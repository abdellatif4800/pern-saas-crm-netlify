import { Router } from "express";
import { ContactsController } from "@repo/api-features";
import { ContactsService } from "@repo/api-features";

const router = Router();

const contactsService = new ContactsService();
const contactsController = new ContactsController(contactsService);

router.get("/contacts", (req, res) =>
  contactsController.getAllContacts(req, res),
);
router.get("/contacts/:id", (req, res) =>
  contactsController.getContactById(req, res),
);
router.post("/contacts", (req, res) =>
  contactsController.createContact(req, res),
);
router.put("/contacts/:id", (req, res) =>
  contactsController.updateContact(req, res),
);
router.patch("/contacts/:id", (req, res) =>
  contactsController.patchContact(req, res),
);
router.delete("/contacts/:id", (req, res) =>
  contactsController.deleteContact(req, res),
);

export default router;
