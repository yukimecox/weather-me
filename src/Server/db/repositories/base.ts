import type Database from "better-sqlite3";
import type { TableSchema } from "../schema/table";

export class BaseRepository<T extends object> {
  protected db: Database.Database;
  protected table: TableSchema;

  constructor(db: Database.Database, table: TableSchema) {
    this.db = db;
    this.table = table;
  }

  insertMany(rows: T[]): void {
    const columns = Object.keys(this.table.columns);
    const statement = this.db.prepare(
      `
        INSERT OR IGNORE INTO ${this.table.name} (${columns.join(", ")})
        VALUES (${columns.map((c) => `@${c}`).join(", ")})
      `
    );

    this.db.transaction(() => rows.forEach((row) => statement.run(row)))();
  }
}