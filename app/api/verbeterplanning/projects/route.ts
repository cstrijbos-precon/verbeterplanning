import { hasDatabase } from "@/lib/db";
import { ACTOR } from "@/lib/actor";
import { verbeterplanningErrorResponse } from "@/lib/verbeterplanning/errors";
import { createProject } from "@/lib/verbeterplanning/projects";
import { createProjectBodySchema } from "@/lib/verbeterplanning/schema";

export async function POST(request: Request) {
  if (!hasDatabase()) {
    return Response.json({ error: "Database not configured" }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = createProjectBodySchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ error: "Validation failed" }, { status: 400 });
  }

  try {
    const project = await createProject(ACTOR, parsed.data);
    return Response.json(project, { status: 201 });
  } catch (error) {
    return verbeterplanningErrorResponse(error);
  }
}
