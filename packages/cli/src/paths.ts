import { homedir } from "node:os";
import { join } from "node:path";

export const CANVASKIT_HOME = join(homedir(), ".canvaskit");
export const CREDENTIALS_PATH = join(CANVASKIT_HOME, "credentials.json");
export const HISTORY_PATH = join(CANVASKIT_HOME, "history.json");
export const BATCH_STATE_PATH = join(CANVASKIT_HOME, "batch-state.json");

export const FIGMA_CAPTURE_SCRIPT_URL =
  "https://mcp.figma.com/mcp/html-to-design/capture.js";
export const FIGMA_MCP_URL = "https://mcp.figma.com/mcp";
