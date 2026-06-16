// better-auth/auth.ts

import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "../prisma/prismaClient";
import { dash } from "@better-auth/infra";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  plugins: [dash()],
  emailAndPassword: {
    enabled: true
  },
  // ADD THIS SECTION:
  trustedOrigins: ["http://localhost:5173"],
  // Ensure this matches your Backend URL exactly:
  baseURL: "http://localhost:8000",
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "EMPLOYEE",
        input: true
      },
    },
  },
  advanced: {
    cookiePrefix: "better-auth",
    // For cross-port on localhost:
    defaultCookieAttributes: {
      sameSite: "lax",
      secure: false, // false for http localhost
      httpOnly: true,
    }
  },
});


