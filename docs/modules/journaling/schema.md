# Journaling Module — Database Schema (`jrn_`)

Designed using **Drizzle ORM** portable column types to run identically on **SQLite** (mobile & local self-hosting) and **PostgreSQL** (server/Kubernetes self-hosting).

---

## 1. Core Table: `jrn_entries`

| Column | SQLite Type | PostgreSQL Type | Description |
| :--- | :--- | :--- | :--- |
| `id` | `TEXT PRIMARY KEY` | `TEXT PRIMARY KEY` | UUIDv7 globally unique identifier |
| `device_id` | `TEXT NOT NULL` | `TEXT NOT NULL` | Originating device ID for delta sync |
| `entry_date` | `TEXT NOT NULL` | `TEXT NOT NULL` | ISO calendar date `YYYY-MM-DD` |
| `star_rating` | `INTEGER` | `SMALLINT` | Optional rating `1` through `5` (`CHECK` constraint) |
| `reflection_text` | `TEXT NOT NULL DEFAULT ''` | `TEXT NOT NULL DEFAULT ''` | Main reflection (*"I will remember today by..."*) |
| `stamp_notes_json` | `TEXT NOT NULL DEFAULT '[]'` | `TEXT NOT NULL DEFAULT '[]'` | JSON array of perforated stamp-strip checklist/note strings |
| `trivia_question` | `TEXT` | `TEXT` | Detected daily postcard prompt text |
| `trivia_answer` | `TEXT` | `TEXT` | User's handwritten answer to the daily prompt |
| `photo_rel_path` | `TEXT` | `TEXT` | Relative path inside `BlobStorageAdapter` (e.g. `journaling/2027/01/29_uuid.jpg`) |
| `photo_sha256` | `TEXT` | `TEXT` | Content hash for future deduplication & sync verification |
| `extraction_engine` | `TEXT NOT NULL` | `TEXT NOT NULL` | `paddleocr-onnx` \| `tesseract` \| `llama-vlm` \| `manual` |
| `raw_ocr_text` | `TEXT` | `TEXT` | Unedited OCR output for debugging or re-parsing |
| `created_at` | `INTEGER NOT NULL` | `BIGINT NOT NULL` | Epoch milliseconds UTC |
| `updated_at` | `INTEGER NOT NULL` | `BIGINT NOT NULL` | Epoch milliseconds UTC (delta-sync cursor) |
| `deleted_at` | `INTEGER` | `BIGINT` | Soft-delete epoch ms UTC (`NULL` when active) |

**Portable Indexes:**
- `idx_jrn_entries_date` on `(entry_date DESC)` where `deleted_at IS NULL`
- `idx_jrn_entries_updated` on `(updated_at ASC)` for delta-sync pagination

---

## 2. Engine-Specific Search Adapters (`SearchAdapter`)

Because SQLite `FTS5` and PostgreSQL `tsvector` are dialect-specific, they are **never** queried directly in shared domain code:

- **SQLite Implementation (`SqliteJournalSearch`):**
  Maintains a virtual table `jrn_entries_fts USING fts5(entry_id UNINDEXED, reflection_text, stamp_notes_text, trivia_answer)` updated cleanly inside repository transactions.
- **PostgreSQL Implementation (`PostgresJournalSearch`):**
  Adds a generated `tsvector` column / `GIN` index over `reflection_text || ' ' || stamp_notes_json || ' ' || coalesce(trivia_answer, '')` inside `drizzle/pg/` migrations.

---

## 3. Physical Storage Layout (`Documents/Swayam/`)

```text
Documents/Swayam/
  backups/
    swayam-latest.sqlite       # Atomic snapshot mirrored after saves
    journaling-entries.json    # Human-readable portable JSON export
  blobs/
    journaling/
      2027/
        01/
          29_<uuid>.jpg        # Compressed original journal page scan
```
