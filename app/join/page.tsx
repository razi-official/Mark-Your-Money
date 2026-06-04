"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { saveHostedClientSession } from "../../lib/hostedSessionClient";
import type {
  HostedParticipant,
  HostedSessionSnapshot
} from "../../lib/hostedSessionTypes";

export default function JoinPage() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const joinSession = async (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    const response = await fetch("/api/sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "join", code, name })
    });

    const payload = (await response.json()) as {
      session?: HostedSessionSnapshot;
      participant?: HostedParticipant;
      error?: string;
    };

    setIsSubmitting(false);

    if (!response.ok || !payload.session || !payload.participant) {
      setError(payload.error ?? "Unable to join session.");
      return;
    }

    saveHostedClientSession({
      code: payload.session.code,
      participantId: payload.participant.id,
      participantName: payload.participant.name,
      role: "participant"
    });
    router.push(`/lobby?code=${payload.session.code}`);
  };

  return (
    <div className="mx-auto max-w-xl px-5 py-12">
      <form
        className="card-panel rounded-2xl p-6 space-y-5"
        onSubmit={joinSession}
      >
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-sky">
            Hosted Session
          </p>
          <h1 className="font-display text-4xl">Join Session</h1>
        </div>
        <label className="block space-y-2">
          <span className="text-sm font-semibold">Session code</span>
          <input
            className="w-full rounded-xl border border-ink/15 bg-white/80 px-4 py-3 uppercase"
            value={code}
            onChange={(event) => setCode(event.target.value.toUpperCase())}
            required
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-semibold">Your name</span>
          <input
            className="w-full rounded-xl border border-ink/15 bg-white/80 px-4 py-3"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <div className="flex flex-wrap gap-3">
          <button
            className="button-primary rounded-full px-6 py-2 text-sm font-semibold"
            disabled={isSubmitting}
          >
            Join
          </button>
          <button
            className="button-secondary rounded-full px-6 py-2 text-sm"
            type="button"
            onClick={() => router.push("/")}
          >
            Main Menu
          </button>
        </div>
      </form>
    </div>
  );
}
