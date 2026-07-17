import { hasDatabase } from "@/lib/db";
import { ACTOR } from "@/lib/actor";
import { setKpiQuarterNote } from "@/lib/verbeterplanning/kpis";
import { setKpiNoteBodySchema } from "@/lib/verbeterplanning/schema";
import { verbeterplanningErrorResponse } from "@/lib/verbeterplanning/errors";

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

  const parsed = setKpiNoteBodySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Validation failed" }, { status: 400 });
  }

  try {
    await setKpiQuarterNote(id, ACTOR, parsed.data.quarterIndex, parsed.data.note);
    return Response.json(parsed.data);
  } catch (error) {
    return verbeterplanningErrorResponse(error);
  }
}
