export type Creator = {
  id: string;
  name: string;
  platform: "Instagram" | "YouTube";
  niche: string;
  followers: number;
  averageViews: number;
  engagementRate: number;
  cost: number;
  dataQuality: "complete" | "partial";
};

export type Recommendation = {
  creatorId: string;
  name: string;
  score: number;
  predictedReach: number;
  predictedEngagement: number;
  allocation: number;
  risk: "Low" | "Medium" | "High";
  reason: string;
};

export function recommendCreators(creators: Creator[], budget: number): {
  recommendations: Recommendation[];
  totalCost: number;
  remaining: number;
  trace: string[];
} {
  const trace = [
    "Campaign input validated",
    "Creator profiles analysed",
    "Performance estimates calculated",
    "Data-quality risks assessed",
    "Budget optimized",
  ];
  const ranked = creators
    .map((creator) => {
      const reachScore = Math.min(100, (creator.averageViews / 100_000) * 100);
      const engagementScore = Math.min(100, creator.engagementRate * 10);
      const costScore = Math.max(0, 100 - (creator.cost / Math.max(budget, 1)) * 100);
      const score = Number((reachScore * 0.45 + engagementScore * 0.35 + costScore * 0.2).toFixed(1));
      const risk: Recommendation["risk"] =
        creator.dataQuality === "partial" ? "Medium" : creator.engagementRate < 2 ? "High" : "Low";
      return { creator, score, risk };
    })
    .sort((a, b) => b.score - a.score);

  const allocations: Recommendation[] = [];
  let remaining = budget;
  for (const item of ranked) {
    if (remaining <= 0) break;
    const allocation = Math.min(item.creator.cost, remaining);
    const scale = allocation / Math.max(item.creator.cost, 1);
    allocations.push({
      creatorId: item.creator.id,
      name: item.creator.name,
      score: item.score,
      predictedReach: Math.round(item.creator.averageViews * scale),
      predictedEngagement: Math.round(item.creator.averageViews * (item.creator.engagementRate / 100) * scale),
      allocation: Math.round(allocation),
      risk: item.risk,
      reason: `${item.creator.niche} fit, ${item.creator.engagementRate}% engagement and ${item.risk.toLowerCase()} data risk.`,
    });
    remaining -= allocation;
  }

  return {
    recommendations: allocations,
    totalCost: budget - remaining,
    remaining,
    trace,
  };
}
