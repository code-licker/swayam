/**
 * Core contracts shared across every Swayam module, platform app, and self-hosted server.
 */

export type DbDialect = 'sqlite' | 'postgres';

export interface SyncMetadata {
  /** Globally unique UUIDv7 identifier */
  id: string;
  /** Device identifier that created/modified this revision */
  deviceId: string;
  /** Epoch ms UTC */
  createdAt: number;
  /** Epoch ms UTC (used for delta sync cursors) */
  updatedAt: number;
  /** Soft delete timestamp (null if active) */
  deletedAt: number | null;
}

export interface DaySummaryMetric {
  labelKey: string;
  value: string;
}

export interface DaySummaryCard {
  moduleId: string;
  titleKey: string;
  headline: string;
  metrics: DaySummaryMetric[];
  route: string;
}

export interface SearchResultItem {
  id: string;
  moduleId: string;
  entryDate: string;
  snippet: string;
  score: number;
}

export interface SearchAdapter {
  index(doc: { id: string; content: string; metadata?: Record<string, string> }): Promise<void>;
  remove(id: string): Promise<void>;
  search(query: string, limit?: number): Promise<SearchResultItem[]>;
}

export interface BlobStorageAdapter {
  saveBlob(relativePath: string, bytes: Uint8Array, mimeType: string): Promise<string>;
  readBlob(relativePath: string): Promise<Uint8Array | null>;
  deleteBlob(relativePath: string): Promise<void>;
}

export interface SwayamModuleManifest {
  id: string;
  tablePrefix: string;
  i18nNamespace: string;
  defaultEnabled: boolean;
  getDaySummary(isoDate: string): Promise<DaySummaryCard | null>;
}
