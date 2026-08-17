export const JOURNEY_SOFT_CAP = 20;
export const JOURNEY_STORAGE_KEY = "canvaskit:journey-vault";

export type CaptureKind = "entire" | "component";

export interface JourneyClipboardPayload {
  /** MIME type → base64-encoded bytes from the system clipboard after Mode A capture */
  byMimeType: Record<string, string>;
}

export interface JourneyStep {
  id: string;
  order: number;
  label: string;
  pageUrl: string;
  pageTitle: string;
  selector: string;
  viewport: { w: number; h: number; dpr: number };
  timestamp: string;
  captureKind: CaptureKind;
  selected: boolean;
  payload: JourneyClipboardPayload;
  /** Optional local canvas thumbnail (not Figma clipboard decode). */
  previewDataUrl?: string;
}

export interface Journey {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  steps: JourneyStep[];
}
