import express from "express";
import { config } from "./config";
import { readReportFile } from "./files";

const adminApp = express();
adminApp.get("/files", readReportFile);
adminApp.listen(config.adminPort, config.adminHost);
