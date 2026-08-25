import { describe, it, expect } from 'vitest';
import { assertTenantAccess, requireRole, AuthorizationError, AuthenticationError } from '@/lib/rbac';

describe('Multi-Tenancy & RBAC Security Boundary', () => {
  it('should allow access when session tenant matches target resource tenant', () => {
    const sessionTenantId = 'tenant_vows_and_frames_123';
    const targetTenantId = 'tenant_vows_and_frames_123';

    expect(() => assertTenantAccess(sessionTenantId, targetTenantId)).not.toThrow();
  });

  it('CRITICAL SECURITY: should throw AuthorizationError when tenant A attempts to access tenant B data', () => {
    const sessionTenantId = 'tenant_vows_and_frames_123';
    const maliciousCrossTenantId = 'tenant_pixeloce_456';

    expect(() => assertTenantAccess(sessionTenantId, maliciousCrossTenantId)).toThrow(
      AuthorizationError
    );
  });

  it('should throw AuthenticationError when session tenant is null or undefined', () => {
    expect(() => assertTenantAccess(null, 'tenant_vows_and_frames_123')).toThrow(
      AuthenticationError
    );
    expect(() => assertTenantAccess(undefined, 'tenant_vows_and_frames_123')).toThrow(
      AuthenticationError
    );
  });

  it('should enforce role-based access control (ADMIN vs STAFF)', () => {
    expect(() => requireRole('ADMIN', ['ADMIN'])).not.toThrow();
    expect(() => requireRole('STAFF', ['ADMIN', 'STAFF'])).not.toThrow();
    expect(() => requireRole('STAFF', ['ADMIN'])).toThrow(AuthorizationError);
    expect(() => requireRole(undefined, ['ADMIN'])).toThrow(AuthorizationError);
  });
});
