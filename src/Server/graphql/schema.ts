import { createSchema } from "graphql-yoga";
import type { WeatherReader } from "../db/repositories/weather";
import { weatherResolvers, weatherTypeDefs } from "./weather";

export function buildSchema(weather: WeatherReader) {
  return createSchema({
    typeDefs: [weatherTypeDefs],
    resolvers: [weatherResolvers(weather)]
  });
};