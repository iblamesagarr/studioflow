export class AuthorizationError extends Error {
  constructor(message: string = 'Forbidden: Access denied to this tenant resource') {
    super(message);
    this.name = 'AuthorizationError';
  }
}

export class AuthenticationError extends Error {
  constructor(message: string = 'Unauthorized: Active session required') {
    super(message);
    this.name = 'AuthenticationError';
  }
}

/**
 * Validates that the active session's businessId matches the requested resource's businessId.
 * This is the critical multi-tenant security boundary.
 */
export function assertTenantAccess(sessionBusinessId: string | undefined | null, targetBusinessId: string): void {
  if (!sessionBusinessId) {
    throw new AuthenticationError('Unauthorized: No tenant found in session');
  }

  if (sessionBusinessId !== targetBusinessId) {
    throw new AuthorizationError(
      `Access Denied: Session tenant (${sessionBusinessId}) is not authorized to access resource owned by (${targetBusinessId})`
    );
  }
}

/**
 * Enforces role-based permissions (ADMIN vs STAFF)
 */
export function requireRole(userRole: string | undefined | null, allowedRoles: string[] = ['ADMIN']): void {
  if (!userRole || !allowedRoles.includes(userRole)) {
    throw new AuthorizationError(`Access Denied: Requires one of [${allowedRoles.join(', ')}] role`);
  }
}

/**
 * Helper to generate Prisma tenant-scoped where filter
 */
export function tenantScope(businessId: string) {
  return { businessId };
}
