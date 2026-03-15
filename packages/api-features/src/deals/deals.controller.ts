import type { Request, Response } from "express";
import type {
  DealUncheckedCreateInput,
  DealUncheckedUpdateInput,
} from "@repo/api-configs";
import { DealsService } from "./deals.services";

export class DealsController {
  constructor(private readonly dealsService: DealsService) {}

  async getAllDeals(_req: Request, res: Response) {
    try {
      const deals = await this.dealsService.getAllDeals();
      return res.json(deals);
    } catch (error) {
      console.error("Failed to fetch deals:", error);
      return res.status(500).json({ error: "Failed to fetch deals" });
    }
  }

  async getDealById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deal = await this.dealsService.getDealById(id);
      if (!deal) {
        return res.status(404).json({ error: "Deal not found" });
      }
      return res.json(deal);
    } catch (error) {
      console.error("Failed to fetch deal:", error);
      return res.status(500).json({ error: "Failed to fetch deal" });
    }
  }

  async createDeal(req: Request, res: Response) {
    try {
      const data = req.body as DealUncheckedCreateInput;
      const deal = await this.dealsService.createDeal({
        ...data,
        value:
          typeof data.value === "string" ? parseFloat(data.value) : data.value,
      });
      return res.status(201).json(deal);
    } catch (error) {
      console.error("Failed to create deal:", error);
      return res.status(500).json({ error: "Failed to create deal" });
    }
  }

  async updateDeal(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body as DealUncheckedUpdateInput;
      const deal = await this.dealsService.updateDeal(id, {
        ...data,
        value:
          typeof data.value === "string" ? parseFloat(data.value) : data.value,
      });
      return res.json(deal);
    } catch (error) {
      console.error("Failed to update deal:", error);
      return res.status(500).json({ error: "Failed to update deal" });
    }
  }

  async patchDeal(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const data = req.body as Partial<DealUncheckedUpdateInput>;
      const deal = await this.dealsService.patchDeal(id, {
        ...data,
        value:
          typeof data.value === "string" ? parseFloat(data.value) : data.value,
      });
      return res.json(deal);
    } catch (error) {
      console.error("Failed to patch deal:", error);
      return res.status(500).json({ error: "Failed to patch deal" });
    }
  }

  async deleteDeal(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await this.dealsService.deleteDeal(id);
      return res.status(204).send();
    } catch (error) {
      console.error("Failed to delete deal:", error);
      return res.status(500).json({ error: "Failed to delete deal" });
    }
  }
}
