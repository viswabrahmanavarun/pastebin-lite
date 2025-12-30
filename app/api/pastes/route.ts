import { NextResponse } from "next/server";
import { createPaste } from "../../../lib/paste.service";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (!body.content || typeof body.content !== "string") {
      return NextResponse.json(
        { error: "content is required" },
        { status: 400 }
      );
    }

    const paste = await createPaste({
      content: body.content,
      ttlSeconds: body.ttl_seconds,
      maxViews: body.max_views,
    });

    return NextResponse.json({
      id: paste.id,
      url: `${process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"}/p/${paste.id}`,
    });
  } catch {
    return NextResponse.json(
      { error: "invalid request" },
      { status: 400 }
    );
  }
}
