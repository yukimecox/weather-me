import type { WeatherDay, WeatherSource } from "./types";

export class OpenMeteoSource implements WeatherSource {
  private url: string;

  constructor(url: string) {
    this.url = url;
  }

  async fetchDays(): Promise<WeatherDay[]> {
    const res = await fetch(this.url);
    if (!res.ok) throw new Error(await res.text());

    const { daily } = await res.json();
    return daily.time.map((date: string, i: number ) => ({
      date,
      weather_code: daily.weather_code[i],
      temperature_2m_max: daily.temperature_2m_max[i],
      temperature_2m_min: daily.temperature_2m_min[i],
    }))
  }
}