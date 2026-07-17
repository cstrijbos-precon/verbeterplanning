import { hasDatabase } from "@/lib/db";
import { ACTOR } from "@/lib/actor";
import { verbeterplanningErrorResponse } from "@/lib/verbeterplanning/errors";
import { updateProjectMeta } from "@/lib/verbeterplanning/projects";
import { updateProjectMetaBodySchema } from "@/lib/verbeterplanning/schema";

interface RouteContext {
  params: Promise<{ code: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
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

  const parsed = updateProjectMetaBodySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Validation failed" }, { status: 400 });
  }

  try {
    const project = await updateProjectMeta(code, ACTOR, parsed.data);
    return Response.json(project);
  } catch (error) {
    return verbeterplanningErrorResponse(error);
  }
}
