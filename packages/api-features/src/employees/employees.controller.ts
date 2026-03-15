import type { Request, Response } from "express";
import type { UserCreateInput, UserUpdateInput } from "@repo/api-configs";
import { EmployeesService } from "./employees.services";

export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  async getAllEmployees(_req: Request, res: Response) {
    try {
      const employees = await this.employeesService.getAllEmployees();
      return res.json(employees);
    } catch (error) {
      console.error("Failed to fetch employees:", error);
      return res.status(500).json({ error: "Failed to fetch employees" });
    }
  }

  async getEmployeeById(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      if (!id) {
        return res.status(400).json({ error: "Employee ID is required" });
      }
      const employee = await this.employeesService.getEmployeeById(id);
      if (!employee) {
        return res.status(404).json({ error: "Employee not found" });
      }
      return res.json(employee);
    } catch (error) {
      console.error("Failed to fetch employee:", error);
      return res.status(500).json({ error: "Failed to fetch employee" });
    }
  }

  async createEmployee(req: Request, res: Response) {
    try {
      const data = req.body as UserCreateInput;
      const employee = await this.employeesService.createEmployee(data);
      return res.status(201).json(employee);
    } catch (error) {
      console.error("Failed to create employee:", error);
      return res.status(500).json({ error: "Failed to create employee" });
    }
  }

  async updateEmployee(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      if (!id) {
        return res.status(400).json({ error: "Employee ID is required" });
      }
      const data = req.body as UserUpdateInput;
      const employee = await this.employeesService.updateEmployee(id, data);
      return res.json(employee);
    } catch (error) {
      console.error("Failed to update employee:", error);
      return res.status(500).json({ error: "Failed to update employee" });
    }
  }

  async deleteEmployee(req: Request, res: Response) {
    try {
      const id = String(req.params.id);
      if (!id) {
        return res.status(400).json({ error: "Employee ID is required" });
      }
      await this.employeesService.deleteEmployee(id);
      return res.status(204).send();
    } catch (error) {
      console.error("Failed to delete employee:", error);
      return res.status(500).json({ error: "Failed to delete employee" });
    }
  }
}
