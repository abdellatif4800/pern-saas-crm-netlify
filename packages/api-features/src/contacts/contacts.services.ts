import { prisma } from "@repo/api-configs";
import type {
  ContactUncheckedCreateInput,
  ContactUpdateInput,
  ContactModel,
} from "@repo/api-configs";

export class ContactsService {
  async getAllContacts(): Promise<ContactModel[]> {
    return prisma.contact.findMany({
      include: { assignedTo: true },
    });
  }

  async getContactById(id: string): Promise<ContactModel | null> {
    return prisma.contact.findUnique({
      where: { id },
      include: { assignedTo: true },
    });
  }

  async createContact(
    data: ContactUncheckedCreateInput,
  ): Promise<ContactModel> {
    return prisma.contact.create({
      data,
      include: { assignedTo: true },
    });
  }

  async updateContact(
    id: string,
    data: ContactUpdateInput,
  ): Promise<ContactModel> {
    return prisma.contact.update({
      where: { id },
      data,
      include: { assignedTo: true },
    });
  }

  async patchContact(
    id: string,
    data: Partial<ContactUpdateInput>,
  ): Promise<ContactModel> {
    return prisma.contact.update({
      where: { id },
      data,
      include: { assignedTo: true },
    });
  }

  async deleteContact(id: string): Promise<void> {
    await prisma.contact.delete({
      where: { id },
    });
  }
}
