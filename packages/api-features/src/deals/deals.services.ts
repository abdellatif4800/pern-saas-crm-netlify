import { prisma } from "@repo/api-configs";
import type {
  DealUncheckedCreateInput,
  DealUncheckedUpdateInput,
  DealModel,
} from "@repo/api-configs";


export class DealsService {
  async getAllDeals(): Promise<DealModel[]> {
    return prisma.deal.findMany({
      include: { assignedTo: true, contact: true },
    });
  }

  async getDealById(id: string): Promise<DealModel | null> {
    return prisma.deal.findUnique({
      where: { id },
      include: { assignedTo: true, contact: true },
    });
  }

  async createDeal(data: DealUncheckedCreateInput): Promise<DealModel> {

    return prisma.deal.create({
      data: {
        ...data,
      },
      include: { assignedTo: true, contact: true },
    });
  }

  async updateDeal(
    id: string,
    data: DealUncheckedUpdateInput,
  ): Promise<DealModel> {
    const existing = await prisma.deal.findUnique({ where: { id } });
    if (!existing) throw new Error("Deal not found");


    return prisma.deal.update({
      where: { id },
      data: {
        ...data,
      },
      include: { assignedTo: true, contact: true },
    });
  }

  async patchDeal(
    id: string,
    data: Partial<DealUncheckedUpdateInput>,
  ): Promise<DealModel> {
    const existing = await prisma.deal.findUnique({ where: { id } });
    if (!existing) throw new Error("Deal not found");

    return prisma.deal.update({
      where: { id },
      data: {
        ...data,
      },
      include: { assignedTo: true, contact: true },
    });
  }

  async deleteDeal(id: string): Promise<void> {
    await prisma.deal.delete({
      where: { id },
    });
  }
}
