import { Router } from "express";
import * as controller from "../controllers/contacts.controller";
import { validate } from "../middleware/validate.middleware";
import { CreateContactSchema, UpdateContactSchema } from "@interview/types";

const router = Router();

router.get("/company/:companyId", controller.getByCompany);
router.post("/", validate(CreateContactSchema), controller.create);
router.patch("/:id", validate(UpdateContactSchema), controller.update);
router.delete("/:id", controller.remove);

export default router;