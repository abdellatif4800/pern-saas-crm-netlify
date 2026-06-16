import { Router } from "express";
import { DealsController } from "@repo/api-features";
import { DealsService } from "@repo/api-features";

const router = Router();

const dealsService = new DealsService();
const dealsController = new DealsController(dealsService);

router.get("/deals", (req, res) => dealsController.getAllDeals(req, res));
router.get("/deals/:id", (req, res) => dealsController.getDealById(req, res));
router.post("/deals", (req, res) => dealsController.createDeal(req, res));
router.put("/deals/:id", (req, res) => dealsController.updateDeal(req, res));
router.patch("/deals/:id", (req, res) => dealsController.patchDeal(req, res));
router.delete("/deals/:id", (req, res) => dealsController.deleteDeal(req, res));

export default router;
