export const platformPermissions = [
  "platform.tenant.read",
  "platform.tenant.manage",
  "platform.organization.read",
  "platform.organization.manage",
  "platform.user.read",
  "platform.user.manage",
  "platform.role.read",
  "platform.role.manage",
  "platform.audit.read",
  "platform.module.read",
  "platform.module.manage",
] as const;

export type PlatformPermission = (typeof platformPermissions)[number];
