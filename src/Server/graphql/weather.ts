import type { WeatherReader } from "../db/repositories/weather";

export const weatherTypeDefs = `
  type Day {
    date: String!
    weatherCode: Int!
    tempMax: Float!
    tempMin: Float!
  }
  type Query {
    days(start: String!, end: String!): [Day!]!
  }
`;

export const weatherResolvers = (weather: WeatherReader) => ({
  Query: {
    days: (_: unknown, args: { start: string; end: string }) =>
      weather.findBetween(args.start, args.end)
  }
});