import type { Request, Response } from "express";
import type {
  ContactUncheckedCreateInput,
  ContactUpdateInput,
} from "@repo/api-configs";
import { ContactsService } from "./contacts.services";

export class ContactsController {
  constructor(private readonly contactsService: ContactsService) {}

  async getAllContacts(_req: Request, res: Response) {
    try {
      const contacts = await this.contactsService.getAllContacts();
      return res.json(contacts);
    } catch (error) {
      console.error("Failed to fetch contacts:", error);
      return res.status(500).json({ error: "Failed to fetch contacts" });
    }
  }

  async getContactById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const contact = await this.contactsService.getContactById(id);
      if (!contact) {
        return res.status(404).json({ error: "Contact not found" });
      }
      return res.json(contact);
    } catch (error) {
      console.error("Failed to fetch contact:", error);
      return res.status(500).json({ error: "Failed to fetch contact" });
    }
  }

  async createContact(req: Request, res: Response) {
    try {
      const data = req.body as ContactUncheckedCreateInput;
      const contact = await this.contactsService.createContact(data);
      return res.status(201).json(contact);
    } catch (error) {
      console.error("Failed to create contact:", error);
      return res.status(500).json({ error: "Failed to create contact" });
    }
  }

  async updateContact(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body as ContactUpdateInput;
      const contact = await this.contactsService.updateContact(id, data);
      return res.json(contact);
    } catch (error) {
      console.error("Failed to update contact:", error);
      return res.status(500).json({ error: "Failed to update contact" });
    }
  }

  async patchContact(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body as Partial<ContactUpdateInput>;
      const contact = await this.contactsService.patchContact(id, data);
      return res.json(contact);
    } catch (error) {
      console.error("Failed to patch contact:", error);
      return res.status(500).json({ error: "Failed to patch contact" });
    }
  }

  async deleteContact(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await this.contactsService.deleteContact(id);
      return res.status(204).send();
    } catch (error) {
      console.error("Failed to delete contact:", error);
      return res.status(500).json({ error: "Failed to delete contact" });
    }
  }
}
