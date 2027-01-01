import { describe, expect, it } from "vitest";
import { recommendCreators, type Creator } from "./decision-engine";

const creator: Creator = {
  id: "test",
  name: "Test Creator",
  platform: "Instagram",
  niche: "Beauty",
  followers: 100000,
  averageViews: 50000,
  engagementRate: 5,
  cost: 100000,
  dataQuality: "complete",
};

describe("recommendCreators", () => {
  it("returns a recommendation without exceeding the budget", () => {
    const result = recommendCreators([creator], 75000);
    expect(result.totalCost).toBeLessThanOrEqual(75000);
    expect(result.remaining).toBeGreaterThanOrEqual(0);
  });

  it("returns a transparent decision trace", () => {
    const result = recommendCreators([creator], 100000);
    expect(result.trace).toContain("Budget optimized");
  });
});
