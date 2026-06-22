import { Router } from "express";
import * as controller from "../controllers/resume-match.controller";

const router = Router();

router.post("/embed", controller.embedResume);
router.get("/match/:resumeId", controller.matchResume);

export default router;