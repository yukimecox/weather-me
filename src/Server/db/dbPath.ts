import { fileURLToPath } from "node:url";

export const DB_PATH = fileURLToPath(
  new URL("../../../data/weather.db", import.meta.url),
);