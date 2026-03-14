import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, adminAc } from "better-auth/plugins/admin/access";

const statement = {
  ...defaultStatements,
  adminLayout: ["create", "update", "read", "delete"],
} as const;

export const ac = createAccessControl(statement);

export const admin = ac.newRole({
  ...adminAc.statements,
  adminLayout: ["create", "update"],
});

export const user = ac.newRole({
  user: ["create"], //ini bakal di ganti nanti
});
