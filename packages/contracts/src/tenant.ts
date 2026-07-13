import { z } from "zod";

export const tenantContextSchema = z.object({
  tenantId: z.uuid(),
  userId: z.uuid(),
  membershipId: z.uuid(),
  organizationId: z.uuid().optional(),
  branchId: z.uuid().optional(),
  permissions: z.array(z.string()),
});

export type TenantContext = z.infer<typeof tenantContextSchema>;
