import { NextResponse } from "next/server";
import {
  getHostedSession,
  updateHostedSessionStatus
} from "../../../../lib/server/sessionRegistry";
import type { HostedSessionStatus } from "../../../../lib/hostedSessionTypes";

export async function GET(
  _request: Request,
  { params }: { params: { code: string } }
) {
  const session = getHostedSession(params.code);
  if (!session) {
    return NextResponse.json({ error: "Session not found." }, { status: 404 });
  }

  return NextResponse.json({ session });
}

export async function PATCH(
  request: Request,
  { params }: { params: { code: string } }
) {
  const body = (await request.json()) as { status?: HostedSessionStatus };

  if (!body.status || !["waiting", "running", "ended"].includes(body.status)) {
    return NextResponse.json({ error: "Invalid status." }, { status: 400 });
  }

  const session = updateHostedSessionStatus(params.code, body.status);
  if (!session) {
    return NextResponse.json({ error: "Session not found." }, { status: 404 });
  }

  return NextResponse.json({ session });
}
