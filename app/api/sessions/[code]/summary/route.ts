import { NextResponse } from "next/server";
import { saveHostedSummary } from "../../../../../lib/server/sessionRegistry";
import type { HostedSummary } from "../../../../../lib/hostedSessionTypes";

export async function POST(
  request: Request,
  { params }: { params: { code: string } }
) {
  const summary = (await request.json()) as HostedSummary;

  if (!summary.participantId || !summary.participantName) {
    return NextResponse.json({ error: "Participant summary is incomplete." }, { status: 400 });
  }

  const session = saveHostedSummary(params.code, {
    ...summary,
    submittedAt: Date.now()
  });

  if (!session) {
    return NextResponse.json({ error: "Session not found." }, { status: 404 });
  }

  return NextResponse.json({ session });
}
