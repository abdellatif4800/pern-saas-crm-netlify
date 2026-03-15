import { Router } from "express";
import { EmployeesController } from "@repo/api-features";
import { EmployeesService } from "@repo/api-features"

const router = Router();

const employeesService = new EmployeesService();
const employeesController = new EmployeesController(employeesService);

router.get("/employees", (req, res) =>
  employeesController.getAllEmployees(req, res),
);
router.get("/employees/:id", (req, res) =>
  employeesController.getEmployeeById(req, res),
);
router.post("/employees", (req, res) =>
  employeesController.createEmployee(req, res),
);
router.put("/employees/:id", (req, res) =>
  employeesController.updateEmployee(req, res),
);
router.delete("/employees/:id", (req, res) =>
  employeesController.deleteEmployee(req, res),
);

export default router;
