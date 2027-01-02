import type { TableSchema } from "./table";

export const weatherTable: TableSchema = {
  name: "daily_weather",
  columns: {
    date: "TEXT PRIMARY KEY",
    weather_code: "INTEGER NOT NULL",
    temperature_2m_max: "REAL NOT NULL",
    temperature_2m_min: "REAL NOT NULL",
  }
};