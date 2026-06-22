import { Request, Response, NextFunction } from "express";
import * as service from "../services/resume-match.service";

export async function embedResume(req: Request, res: Response, next: NextFunction) {
  try {
    const { label, content } = req.body;
    const resume = await service.embedAndSaveResume(label, content);
    res.status(201).json(resume);
  } catch (err) { next(err); }
}

export async function matchResume(req: Request, res: Response, next: NextFunction) {
  try {
    const scores = await service.matchResumeToCompanies(req.params.resumeId as string);
    res.json(scores);
  } catch (err) { next(err); }
}
