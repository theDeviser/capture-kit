import { describe, expect, it } from "vitest";
import {
  createWalkState,
  currentWalkStep,
  markWalkCaptured,
  markWalkFailed,
  walkProgress,
} from "../src/walk.js";

describe("walk state machine", () => {
  it("creates pending routes", () => {
    const w = createWalkState([
      { url: "http://localhost:5173/" },
      { url: "http://localhost:5173/playground" },
    ]);
    expect(w.routes).toHaveLength(2);
    expect(currentWalkStep(w)?.status).toBe("pending");
    expect(walkProgress(w).done).toBe(0);
  });

  it("advances on capture and fail", () => {
    let w = createWalkState([
      { url: "http://a/" },
      { url: "http://b/" },
    ]);
    w = markWalkCaptured(w);
    expect(w.routes[0]!.status).toBe("captured");
    expect(w.index).toBe(1);
    w = markWalkFailed(w, "boom");
    expect(w.routes[1]!.status).toBe("failed");
    expect(walkProgress(w).complete).toBe(true);
  });
});
