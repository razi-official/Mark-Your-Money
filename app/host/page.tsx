"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { saveHostedClientSession } from "../../lib/hostedSessionClient";
import type {
  HostedParticipant,
  HostedSessionSnapshot
} from "../../lib/hostedSessionTypes";

export default function HostPage() {
  const router = useRouter();
  const [name, setName] = useState("Host");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const createSession = async (event: FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);
    setError("");

    const response = await fetch("/api/sessions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "create", name })
    });

    const payload = (await response.json()) as {
      session?: HostedSessionSnapshot;
      participant?: HostedParticipant;
      error?: string;
    };

    setIsSubmitting(false);

    if (!response.ok || !payload.session || !payload.participant) {
      setError(payload.error ?? "Unable to create session.");
      return;
    }

    saveHostedClientSession({
      code: payload.session.code,
      participantId: payload.participant.id,
      participantName: payload.participant.name,
      role: "host"
    });
    router.push(`/lobby?code=${payload.session.code}`);
  };

  return (
    <div className="mx-auto max-w-xl px-5 py-12">
      <form
        className="card-panel rounded-2xl p-6 space-y-5"
        onSubmit={createSession}
      >
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-sky">
            Hosted Session
          </p>
          <h1 className="font-display text-4xl">Host Mark Your Money</h1>
        </div>
        <label className="block space-y-2">
          <span className="text-sm font-semibold">Host name</span>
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
            Create Session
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
