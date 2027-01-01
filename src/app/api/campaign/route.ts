import { NextResponse } from "next/server";
import { z } from "zod";
import { recommendCreators } from "@/lib/decision-engine";

const inputSchema = z.object({
  budget: z.number().int().min(1000),
  creators: z.array(z.object({
    id: z.string(),
    name: z.string(),
    platform: z.enum(["Instagram", "YouTube"]),
    niche: z.string(),
    followers: z.number(),
    averageViews: z.number(),
    engagementRate: z.number(),
    cost: z.number(),
    dataQuality: z.enum(["complete", "partial"]),
  })),
});

export async function POST(request: Request) {
  const parsed = inputSchema.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  return NextResponse.json(recommendCreators(parsed.data.creators, parsed.data.budget));
}
