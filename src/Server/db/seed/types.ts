export interface WeatherDay {
  date: string;
  weather_code: number;
  temperature_2m_max: number;
  temperature_2m_min: number;
}

export interface WeatherSource {
  fetchDays(): Promise<WeatherDay[]>;
}
export interface WeatherWriter {
  insertMany(days: WeatherDay[]): void;
}