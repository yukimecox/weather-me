import type { WeatherDay } from "@/Services/weatherApi";
import { BaseRepository } from "./base";
import type Database from "better-sqlite3";
import { weatherTable } from "../schema/weather";

export interface Day {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
}

export interface WeatherReader {
  findBetween(start: string, end: string): Day[];
}

export class WeatherRepository extends BaseRepository<WeatherDay> implements WeatherReader {
  constructor(db: Database.Database) {
    super(db, weatherTable);
  }

  findBetween(start: string, end: string): Day[] {
    return this.db
      .prepare(
        `
          SELECT 
            date, weather_code AS weatherCode,
            temperature_2m_max AS tempMax,
            temperature_2m_min AS tempMin
          FROM ${this.table.name}
          WHERE date BETWEEN ? AND ?
          ORDER BY date
        `
      )
      .all(start, end) as Day[];
  }
}