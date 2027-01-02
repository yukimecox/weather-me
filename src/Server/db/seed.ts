import Database from "better-sqlite3";
import { BaseRepository } from "./repositories/base";
import { weatherTable } from "./schema/weather";
import { WeatherSeeder } from "./seed/seeder";
import { OpenMeteoSource } from "./seed/openMeteoSource";
import type { WeatherDay } from "./seed/types";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DB_PATH } from "./dbPath";

const params = new URLSearchParams({
  latitude: "35.6895",
  longitude: "139.6917",
  start_date: "2025-01-01",
  end_date: "2025-12-31",
  daily: "weather_code,temperature_2m_max,temperature_2m_min",
  timezone: "Asia/Tokyo",
});

const url = new URL("https://archive-api.open-meteo.com/v1/archive");
url.search = params.toString();

async function main() {
  mkdirSync(dirname(DB_PATH), { recursive: true });
  const db = new Database(DB_PATH);
  const repository = new BaseRepository<WeatherDay>(db, weatherTable);
  await new WeatherSeeder(new OpenMeteoSource(url.toString()), repository).run();
  db.close();
};

main();