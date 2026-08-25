import { NextAuthOptions, getServerSession } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import prisma from './db';
import { logger } from './logger';

export const authOptions: NextAuthOptions = {
  session: {
    strategy: 'jwt',
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: '/login',
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error('Email and password required');
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email.toLowerCase().trim() },
          include: { business: true },
        });

        if (!user) {
          logger.warn('Login attempt with non-existent user', { email: credentials.email });
          return null;
        }

        const isPasswordValid = await bcrypt.compare(credentials.password, user.passwordHash);
        if (!isPasswordValid) {
          logger.warn('Invalid password attempt', { email: credentials.email });
          return null;
        }

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          businessId: user.businessId,
          businessName: user.business.name,
          businessSlug: user.business.slug,
        } as any;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
        token.businessId = (user as any).businessId;
        token.businessName = (user as any).businessName;
        token.businessSlug = (user as any).businessSlug;
      }

      // Allow runtime tenant switching in demo/multi-tenant dev environment if updated
      if (trigger === 'update' && session?.businessId) {
        token.businessId = session.businessId;
        token.businessName = session.businessName;
        token.businessSlug = session.businessSlug;
      }

      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
        (session.user as any).businessId = token.businessId;
        (session.user as any).businessName = token.businessName;
        (session.user as any).businessSlug = token.businessSlug;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET || 'studioflow_super_secret_jwt_key_development_32_bytes_long',
};

export async function getCurrentUser() {
  const session = await getServerSession(authOptions);
  return session?.user as any;
}
