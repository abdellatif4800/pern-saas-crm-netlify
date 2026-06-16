import { prisma } from "@repo/api-configs";
import type {
  UserCreateInput,
  UserUpdateInput,
  UserModel,
} from "@repo/api-configs";

export class EmployeesService {
  async getAllEmployees(): Promise<UserModel[]> {
    return prisma.user.findMany({
      where: { role: "EMPLOYEE" },
      include: { deals: true },
    });
  }

  async getEmployeeById(id: string): Promise<UserModel | null> {
    return prisma.user.findUnique({
      where: { id },
      include: { contacts: true, deals: true },
    });
  }

  async createEmployee(data: UserCreateInput): Promise<UserModel> {
    return prisma.user.create({
      data,
      include: { contacts: true, deals: true },
    });
  }

  async updateEmployee(id: string, data: UserUpdateInput): Promise<UserModel> {
    return prisma.user.update({
      where: { id },
      data,
      include: { contacts: true, deals: true },
    });
  }

  async deleteEmployee(id: string): Promise<void> {
    await prisma.user.delete({
      where: { id },
    });
  }
}
