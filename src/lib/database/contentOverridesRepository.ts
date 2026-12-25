import type { ContentFieldValue } from '../editableContent/contentFields';

interface ContentOverrideRow {
  content_key: string;
  content_value: string;
}

/** Reads and writes the site texts and prices that the owner changed in the backoffice (table `content_overrides`). */
export class ContentOverridesRepository {
  constructor(private readonly database: D1Database) {}

  /** All stored values, by content key. */
  async findAll(): Promise<Map<string, string>> {
    const { results } = await this.database
      .prepare('SELECT content_key, content_value FROM content_overrides')
      .all<ContentOverrideRow>();
    return new Map(results.map((row) => [row.content_key, row.content_value]));
  }

  /**
   * Stores the given values and removes the given keys in one transaction.
   * A removed key falls back to the default value in the code.
   */
  async saveChanges(valuesToStore: Map<string, ContentFieldValue>, keysToRemove: string[]): Promise<void> {
    const upsertStatement = this.database.prepare(
      `INSERT INTO content_overrides (content_key, content_value) VALUES (?1, ?2)
       ON CONFLICT (content_key) DO UPDATE SET content_value = excluded.content_value, updated_at = CURRENT_TIMESTAMP`,
    );
    const deleteStatement = this.database.prepare('DELETE FROM content_overrides WHERE content_key = ?1');

    const statements = [
      ...[...valuesToStore].map(([contentKey, value]) => upsertStatement.bind(contentKey, String(value))),
      ...keysToRemove.map((contentKey) => deleteStatement.bind(contentKey)),
    ];
    if (statements.length > 0) {
      await this.database.batch(statements);
    }
  }
}
