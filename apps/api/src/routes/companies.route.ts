import { Router } from "express";
import * as controller from "../controllers/companies.controller";
import { validate } from "../middleware/validate.middleware";
import { CreateCompanySchema, UpdateCompanySchema } from "@interview/types";

const router = Router();

router.get("/dashboard", controller.dashboard);
router.get("/", controller.getAll);
router.get("/:id", controller.getOne);
router.post("/", validate(CreateCompanySchema), controller.create);
router.patch("/:id", validate(UpdateCompanySchema), controller.update);
router.delete("/:id", controller.remove);

export default router;