import { Router } from "express";
import { parseEmail } from "../controllers/email-parser.controller";

const router = Router();

router.post("/", parseEmail);

export default router;