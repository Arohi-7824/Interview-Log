import { Request, Response, NextFunction } from "express";
import * as service from "../services/contacts.service";

export async function getByCompany(req: Request, res: Response, next: NextFunction) {
  try {
    const contacts = await service.getContactsByCompany(req.params.companyId as string);
    res.json(contacts);
  } catch (err) { next(err); }
}

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const contact = await service.createContact(req.body);
    res.status(201).json(contact);
  } catch (err) { next(err); }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const contact = await service.updateContact(req.params.id as string, req.body);
    res.json(contact);
  } catch (err) { next(err); }
}

export async function remove(req: Request, res: Response, next: NextFunction) {
  try {
    await service.deleteContact(req.params.id as string);
    res.status(204).send();
  } catch (err) { next(err); }
}
