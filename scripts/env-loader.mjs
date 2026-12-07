import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

/**
 * Carga variables desde .env.local y .env (sin sobrescribir las ya presentes en process.env).
 */
export function loadEnvFiles(rootDir = process.cwd()) {
  for (const filename of [".env.local", ".env"]) {
    const filePath = resolve(rootDir, filename);
    if (!existsSync(filePath)) continue;

    const lines = readFileSync(filePath, "utf8").split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eqIdx = line.indexOf("=");
      if (eqIdx <= 0) continue;

      const key = line.slice(0, eqIdx).trim();
      let val = line.slice(eqIdx + 1).trim();
      if (
        (val.startsWith('"') && val.endsWith('"')) ||
        (val.startsWith("'") && val.endsWith("'"))
      ) {
        val = val.slice(1, -1);
      }
      if (!(key in process.env)) {
        process.env[key] = val;
      }
    }
  }
}
