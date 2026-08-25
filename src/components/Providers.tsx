'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { SessionProvider, useSession } from 'next-auth/react';
import { ToastProvider } from '@/components/ui/Toast';
import { CommandPalette } from '@/components/ui/CommandPalette';
import { ThemeProvider } from '@/components/theme/ThemeProvider';

interface TenantContextType {
  currentTenant: {
    id: string;
    name: string;
    slug: string;
    role: string;
  };
  setTenant: (tenant: { id: string; name: string; slug: string; role: string }) => void;
  switchTenant: (slug: string) => Promise<void>;
  isLoading: boolean;
}

const defaultTenant = {
  id: '',
  name: 'Vows & Frames',
  slug: 'vows-and-frames',
  role: 'ADMIN',
};

const TenantContext = createContext<TenantContextType>({
  currentTenant: defaultTenant,
  setTenant: () => {},
  switchTenant: async () => {},
  isLoading: false,
});

function TenantProviderInner({ children }: { children: React.ReactNode }) {
  const { data: session, update: updateSession } = useSession();
  const [tenant, setTenant] = useState(defaultTenant);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (session?.user) {
      const user = session.user as any;
      setTenant({
        id: user.businessId || '',
        name: user.businessName || 'Vows & Frames',
        slug: user.businessSlug || 'vows-and-frames',
        role: user.role || 'ADMIN',
      });
    }
  }, [session]);

  const switchTenant = async (slug: string) => {
    try {
      setIsLoading(true);
      const res = await fetch('/api/switch-tenant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetSlug: slug }),
      });
      const data = await res.json();
      if (data.success) {
        setTenant({
          id: data.data.businessId,
          name: data.data.businessName,
          slug: data.data.businessSlug,
          role: data.data.role,
        });
        if (updateSession) {
          await updateSession({
            businessId: data.data.businessId,
            businessName: data.data.businessName,
            businessSlug: data.data.businessSlug,
          });
        }
        window.location.reload();
      }
    } catch (err) {
      console.error('Failed to switch tenant', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TenantContext.Provider
      value={{
        currentTenant: tenant,
        setTenant,
        switchTenant,
        isLoading,
      }}
    >
      {children}
    </TenantContext.Provider>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider>
        <ToastProvider>
          <TenantProviderInner>
            <CommandPalette />
            {children}
          </TenantProviderInner>
        </ToastProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}

export function useTenant() {
  return useContext(TenantContext);
}
