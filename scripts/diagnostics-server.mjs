import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const LOG_DIR = process.env.LOG_DIR ?? "/var/log/app";

createServer(async (request, response) => {
  const { searchParams } = new URL(request.url, "http://localhost");
  try {
    response.end(await readFile(join(LOG_DIR, searchParams.get("file") ?? "app.log"), "utf8"));
  } catch {
    response.writeHead(404).end();
  }
}).listen(Number(process.env.DIAGNOSTICS_PORT ?? 9229), "0.0.0.0");
