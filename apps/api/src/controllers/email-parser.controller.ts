import { Request, Response, NextFunction } from "express";
import { parseRecruiterEmail } from "../services/email-parser.service";

export async function parseEmail(req: Request, res: Response, next: NextFunction) {
  try {
    const { emailText } = req.body;
    const parsed = await parseRecruiterEmail(emailText);
    res.json(parsed);
  } catch (err) { next(err); }
}