import { Request, Response, NextFunction } from "express";
import * as service from "../services/events.service";

export async function getByCompany(req: Request, res: Response, next: NextFunction) {
  try {
    const events = await service.getEventsByCompany(req.params.companyId as string);
    res.json(events);
  } catch (err) { next(err); }
}

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const event = await service.createEvent(req.body);
    res.status(201).json(event);
  } catch (err) { next(err); }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const event = await service.updateEvent(req.params.id as string, req.body);
    res.json(event);
  } catch (err) { next(err); }
}

export async function remove(req: Request, res: Response, next: NextFunction) {
  try {
    await service.deleteEvent(req.params.id as string);
    res.status(204).send();
  } catch (err) { next(err); }
}

export async function complete(req: Request, res: Response, next: NextFunction) {
  try {
    const event = await service.markEventComplete(req.params.id as string);
    res.json(event);
  } catch (err) { next(err); }
}
