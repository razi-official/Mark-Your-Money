"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  clearHostedClientSession,
  getHostedClientSession
} from "../../lib/hostedSessionClient";
import type { HostedSessionSnapshot } from "../../lib/hostedSessionTypes";

export default function LobbyPage() {
  const router = useRouter();
  const [session, setSession] = useState<HostedSessionSnapshot | null>(null);
  const [error, setError] = useState("");
  const clientSession = useMemo(() => getHostedClientSession(), []);
  const code = clientSession?.code;
  const isHost = clientSession?.role === "host";

  useEffect(() => {
    if (!code) {
      setError("No hosted session is active on this device.");
      return;
    }

    let isMounted = true;

    const loadSession = async () => {
      const response = await fetch(`/api/sessions/${code}`);
      const payload = (await response.json()) as {
        session?: HostedSessionSnapshot;
        error?: string;
      };

      if (!isMounted) return;

      if (!response.ok || !payload.session) {
        setError(payload.error ?? "Unable to load session.");
        return;
      }

      setSession(payload.session);
      setError("");
    };

    loadSession();
    const timer = window.setInterval(loadSession, 2000);

    return () => {
      isMounted = false;
      window.clearInterval(timer);
    };
  }, [code]);

  const updateStatus = async (status: HostedSessionSnapshot["status"]) => {
    if (!code) return;

    const response = await fetch(`/api/sessions/${code}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });
    const payload = (await response.json()) as {
      session?: HostedSessionSnapshot;
      error?: string;
    };

    if (!response.ok || !payload.session) {
      setError(payload.error ?? "Unable to update session.");
      return;
    }

    setSession(payload.session);
  };

  const leave = () => {
    clearHostedClientSession();
    router.push("/");
  };

  if (error) {
    return (
      <div className="mx-auto max-w-xl px-5 py-12">
        <div className="card-panel rounded-2xl p-6 space-y-4">
          <p>{error}</p>
          <button className="button-primary rounded-full px-6 py-2 text-sm" onClick={leave}>
            Main Menu
          </button>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-xl px-5 py-12">
        <div className="card-panel rounded-2xl p-6">Loading session...</div>
      </div>
    );
  }

  const completedIds = new Set(session.summaries.map((summary) => summary.participantId));
  const playerCount = session.participants.filter((participant) => !participant.id.startsWith("host_")).length;

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 space-y-6">
      <section className="card-panel rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-sky">Session Code</p>
            <h1 className="font-display text-5xl">{session.code}</h1>
          </div>
          <div className="rounded-full bg-ink px-4 py-2 text-xs uppercase tracking-[0.25em] text-paper">
            {session.status}
          </div>
        </div>
        {isHost ? (
          <div className="flex flex-wrap gap-3">
            <button
              className="button-primary rounded-full px-6 py-2 text-sm font-semibold"
              disabled={session.status !== "waiting"}
              onClick={() => updateStatus("running")}
            >
              Start Session
            </button>
            <button
              className="button-secondary rounded-full px-6 py-2 text-sm"
              disabled={session.status === "ended"}
              onClick={() => updateStatus("ended")}
            >
              End Session
            </button>
            <button className="button-secondary rounded-full px-6 py-2 text-sm" onClick={leave}>
              Main Menu
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            <button
              className="button-primary rounded-full px-6 py-2 text-sm font-semibold"
              disabled={session.status !== "running"}
              onClick={() => router.push("/play")}
            >
              Start Game
            </button>
            <button className="button-secondary rounded-full px-6 py-2 text-sm" onClick={leave}>
              Leave
            </button>
          </div>
        )}
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="card-panel rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-2xl">Participants</h2>
          <p className="text-sm font-semibold">
            Completed: {session.summaries.length} / {playerCount}
          </p>
          <div className="space-y-2">
            {session.participants.map((participant) => (
              <div key={participant.id} className="flex items-center justify-between rounded-xl border border-ink/10 bg-white/70 px-4 py-3">
                <span>{participant.name}</span>
                <span className="text-xs uppercase tracking-[0.2em] text-sky">
                  {participant.id.startsWith("host_")
                    ? "Host"
                    : completedIds.has(participant.id)
                    ? "Done"
                    : "Playing"}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="card-panel rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-2xl">Submissions</h2>
          {session.summaries.length ? (
            <div className="space-y-2">
              {session.summaries.map((summary) => (
                <div key={summary.participantId} className="rounded-xl border border-ink/10 bg-white/70 px-4 py-3">
                  <p className="font-semibold">{summary.participantName}</p>
                  <p className="text-sm">
                    Final total: {summary.totals.bonus2}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm">No submissions yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}
