import { hasDatabase } from "@/lib/db";
import { ACTOR } from "@/lib/actor";
import { verbeterplanningErrorResponse } from "@/lib/verbeterplanning/errors";
import { createKpi } from "@/lib/verbeterplanning/kpis";
import { createKpiBodySchema } from "@/lib/verbeterplanning/schema";

interface RouteContext {
  params: Promise<{ code: string }>;
}

export async function POST(request: Request, context: RouteContext) {
  if (!hasDatabase()) {
    return Response.json({ error: "Database not configured" }, { status: 503 });
  }

  const { code } = await context.params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = createKpiBodySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Validation failed" }, { status: 400 });
  }

  try {
    const kpi = await createKpi(code, ACTOR, parsed.data.type, parsed.data.description ?? "");
    return Response.json(kpi, { status: 201 });
  } catch (error) {
    return verbeterplanningErrorResponse(error);
  }
}
