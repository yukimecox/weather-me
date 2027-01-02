export interface WeatherDay {
  date: string;
  weather_code: number;
  temp_max: number;
  temp_min: number;
}

export async function weatherApi(signal: AbortSignal): Promise<WeatherDay[]> {
  const query = `
    query Week($start: String!, $end: String!) {
      days(start: $start, end: $end) {
        date
        weatherCode
        tempMax
        tempMin
      }
    }
  `;
  const params = new URLSearchParams({
    query,
    variables: JSON.stringify({
      start: "2025-12-01",
      end: "2025-12-07",
    }),
  });

  const response = await fetch(`/graphql?${params}`, { signal });
  if (!response.ok) throw new Error(`Weather request failed: ${response.status}`);

  const result: {
    data?: { days: { date: string; weatherCode: number; tempMax: number; tempMin: number }[] } | null;
    errors?: { message: string }[];
  } = await response.json();

  if (result.errors?.length) throw new Error(result.errors.map((error) => error.message).join("; "));
  if (!result.data) throw new Error("GraphQL response has no data");

  return result.data.days.map((day) => ({
    date: day.date,
    weather_code: day.weatherCode,
    temp_max: day.tempMax,
    temp_min: day.tempMin,
  }));
};