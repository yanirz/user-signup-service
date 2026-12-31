import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Request, Response } from "express";
import { config } from "./config";

export async function readReportFile(req: Request, res: Response) {
  const name = String(req.query.name);
  const body = await readFile(join(config.reportsDir, name));
  res.type("application/octet-stream").send(body);
}
