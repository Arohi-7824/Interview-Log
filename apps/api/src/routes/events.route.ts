import { Router } from "express";
import * as controller from "../controllers/events.controller";
import { validate } from "../middleware/validate.middleware";
import { CreateEventSchema, UpdateEventSchema } from "@interview/types";

const router = Router();

router.get("/company/:companyId", controller.getByCompany);
router.post("/", validate(CreateEventSchema), controller.create);
router.patch("/:id", validate(UpdateEventSchema), controller.update);
router.patch("/:id/complete", controller.complete);
router.delete("/:id", controller.remove);

export default router;