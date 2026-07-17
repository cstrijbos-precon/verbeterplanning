import { hasDatabase } from "@/lib/db";
import { ACTOR } from "@/lib/actor";
import { verbeterplanningErrorResponse } from "@/lib/verbeterplanning/errors";
import { setMilestoneMonthStatus } from "@/lib/verbeterplanning/milestones";
import { setMilestoneStatusBodySchema } from "@/lib/verbeterplanning/schema";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
  if (!hasDatabase()) {
    return Response.json({ error: "Database not configured" }, { status: 503 });
  }

  const { id } = await context.params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = setMilestoneStatusBodySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Validation failed" }, { status: 400 });
  }

  try {
    await setMilestoneMonthStatus(id, ACTOR, parsed.data.monthIndex, parsed.data.status);
    return Response.json(parsed.data);
  } catch (error) {
    return verbeterplanningErrorResponse(error);
  }
}
