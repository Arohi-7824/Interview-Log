import { Express } from "express";
import companiesRouter from "./companies.route";
import eventsRouter from "./events.route";
import contactsRouter from "./contacts.route";
import emailParserRouter from "./email-parser.route";
import resumeMatchRouter from "./resume-match.route";

export function mountRoutes(app: Express) {
  app.use("/api/companies", companiesRouter);
  app.use("/api/events", eventsRouter);
  app.use("/api/contacts", contactsRouter);
  app.use("/api/parse-email", emailParserRouter);
  app.use("/api/resume-match", resumeMatchRouter);
}