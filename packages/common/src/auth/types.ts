import type { Request as ExpressRequest } from "express";

export interface AuthRequest extends ExpressRequest {
  user: {
    id: string;
    tenantId: string;
    role: "ADMIN" | "EMPLOYEE";
  };
}

export interface AuthenticatedRequest {
  user: {
    id: string;
    tenantId: string;
    role: "ADMIN" | "EMPLOYEE";
  };
}
