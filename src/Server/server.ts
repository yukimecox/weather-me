import Database from "better-sqlite3";
import Fastify from "fastify";
import { createYoga } from "graphql-yoga";
import { buildSchema } from "./graphql/schema";
import { WeatherRepository } from "./db/repositories/weather";
import { DB_PATH } from "./db/dbPath";

const PORT = 3001;
const fastify = Fastify({ logger: true });
const db = new Database(DB_PATH, { readonly: true });
const yoga = createYoga({ schema: buildSchema(new WeatherRepository(db)) });
fastify.addHook("onClose", () => db.close());
fastify.route({
  url: yoga.graphqlEndpoint,
  method: ["GET", "POST", "OPTIONS"],
  handler: (req, reply) =>
    yoga.handleNodeRequestAndResponse(req, reply)
})

fastify.listen({ port: PORT }, (err, addr) => {
  if (err) {
    fastify.log.error(err);
    process.exit(1);
  }

  fastify.log.info(`Server listening on port ${addr}`);
});