import "dotenv/config";
import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });

export const prisma = new PrismaClient({
  adapter,
  log: ["query", "info", "warn", "error"],
});

export type {
  LeadUncheckedCreateInput,
  LeadModel,
  LeadCreateInput,
  LeadUpdateInput,
} from "./generated/prisma/models/Lead";
export type {
  ContactUncheckedCreateInput,
  ContactModel,
  ContactCreateInput,
  ContactUpdateInput,
} from "./generated/prisma/models/Contact";
export type {
  DealUncheckedCreateInput,
  DealUncheckedUpdateInput,
  DealModel,
  DealCreateInput,
  DealUpdateInput,
} from "./generated/prisma/models/Deal";
export type {
  UserModel,
  UserCreateInput,
  UserUpdateInput,
} from "./generated/prisma/models/User";
