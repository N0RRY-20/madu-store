import { adminClient } from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import { admin, user, ac } from "./permissions";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  plugins: [
    adminClient({
      ac,
      roles: {
        admin,
        user,
      },
    }),
  ],
});
