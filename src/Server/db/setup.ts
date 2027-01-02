import Database from "better-sqlite3";
import type { TableSchema } from "./schema/table";
import { weatherTable } from "./schema/weather";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { DB_PATH } from "./dbPath";

function createTable(db: Database.Database, { name, columns }: TableSchema) {
  const definitions = Object.entries(columns)
    .map(([column, type]) => `${column} ${type}`)
    .join(", ");

  db.exec(`CREATE TABLE ${name} (${definitions})`);
};

mkdirSync(dirname(DB_PATH), { recursive: true });
const db = new Database(DB_PATH);
createTable(db, weatherTable);
db.close();