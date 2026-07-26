export interface HarvestRecord {
  path: string;
  hash: string;
  status: "GREEN" | "PENDING";
  title: string;
  artist: string;
  isrc: string;
  iswc: string;
  timestamp?: string;
  fileSizeMb?: number;
}

export type StatusFilter = "ALL" | "GREEN" | "PENDING";

export interface ScanStats {
  totalFiles: number;
  greenCount: number;
  pendingCount: number;
  greenPercentage: number;
  avgHashTimeMs: number;
}

export interface ProcessingStep {
  name: string;
  subtext: string;
  status: "ACTIVE" | "PROCESSED" | "WAITING" | "IDLE";
  color: string;
}
