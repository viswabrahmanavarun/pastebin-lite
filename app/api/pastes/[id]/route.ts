import { NextResponse } from "next/server";
import { fetchPaste } from "../../../../lib/paste.service";

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const result = await fetchPaste(params.id, {
    headers: {
      get: (name: string) => req.headers.get(name),
    },
  });

  if (!result) {
    return NextResponse.json({ error: "not found" }, { status: 404 });
  }

  const { paste, remainingViews } = result;

  return NextResponse.json({
    content: paste.content,
    remaining_views: remainingViews,
    expires_at: paste.expires_at
      ? new Date(paste.expires_at).toISOString()
      : null,
  });
}
