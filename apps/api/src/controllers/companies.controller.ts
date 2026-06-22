import { Request, Response, NextFunction } from "express";
import * as service from "../services/companies.service";

export async function getAll(req: Request, res: Response, next: NextFunction) {
  try {
    const companies = await service.getAllCompanies();
    res.json(companies);
  } catch (err) { next(err); }
}

export async function getOne(req: Request, res: Response, next: NextFunction) {
  try {
    const company = await service.getCompanyById(req.params.id as string);
    if (!company) { res.status(404).json({ error: "Company not found" }); return; }
    res.json(company);
  } catch (err) { next(err); }
}

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const company = await service.createCompanySimple(req.body);
    res.status(201).json(company);
  } catch (err) { next(err); }
}

export async function update(req: Request, res: Response, next: NextFunction) {
  try {
    const company = await service.updateCompany(req.params.id as string, req.body);
    res.json(company);
  } catch (err) { next(err); }
}

export async function remove(req: Request, res: Response, next: NextFunction) {
  try {
    await service.deleteCompany(req.params.id as string);
    res.status(204).send();
  } catch (err) { next(err); }
}

export async function dashboard(req: Request, res: Response, next: NextFunction) {
  try {
    const data = await service.getDashboardData();
    res.json(data);
  } catch (err) { next(err); }
}
