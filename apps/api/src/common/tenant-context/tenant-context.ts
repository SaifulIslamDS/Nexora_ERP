import type { TenantContext } from "@nexora/contracts";

export const TENANT_CONTEXT = Symbol("TENANT_CONTEXT");

export type RequestTenantContext = TenantContext & {
  requestId: string;
};

// Authentication and request-scoped tenant resolution are intentionally not implemented in the starter.
// The first platform milestone must implement them before any tenant-owned CRUD endpoint is added.
