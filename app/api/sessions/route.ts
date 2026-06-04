import { NextResponse } from "next/server";
import { createHostedSession, joinHostedSession } from "../../../lib/server/sessionRegistry";

export async function POST(request: Request) {
  const body = (await request.json()) as {
    action?: string;
    code?: string;
    name?: string;
  };

  const name = body.name?.trim();
  if (!name) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }

  if (body.action === "create") {
    return NextResponse.json(createHostedSession(name));
  }

  if (body.action === "join") {
    const code = body.code?.trim().toUpperCase();
    if (!code) {
      return NextResponse.json({ error: "Session code is required." }, { status: 400 });
    }

    const result = joinHostedSession(code, name);
    if (!result) {
      return NextResponse.json({ error: "Session not found." }, { status: 404 });
    }

    return NextResponse.json(result);
  }

  return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
}
