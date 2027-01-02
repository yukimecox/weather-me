import type { WeatherSource, WeatherWriter } from "./types";

export class WeatherSeeder {
  private source: WeatherSource;
  private writer: WeatherWriter;

  constructor(source: WeatherSource, writer: WeatherWriter) {
    this.source = source;
    this.writer = writer;
  }

  async run(): Promise<void> {
    this.writer.insertMany(await this.source.fetchDays());
  }
}