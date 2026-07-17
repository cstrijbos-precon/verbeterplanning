import { hasDatabase } from "@/lib/db";
import { getBoard } from "@/lib/verbeterplanning/board";
import { verbeterplanningErrorResponse } from "@/lib/verbeterplanning/errors";

export async function GET() {
  if (!hasDatabase()) {
    return Response.json({ error: "Database not configured" }, { status: 503 });
  }

  try {
    const board = await getBoard();
    return Response.json(board);
  } catch (error) {
    return verbeterplanningErrorResponse(error);
  }
}
