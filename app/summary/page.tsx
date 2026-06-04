"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useGameStore } from "../../lib/gameStore";
import { getHostedClientSession } from "../../lib/hostedSessionClient";
import {
  diffSelections,
  getBonus1Total,
  getBonus2Total,
  getBucketTotals,
  getOptionsByIds,
  ROUND_TOTALS,
  sumCosts
} from "../../lib/gameEngine";
import { TEXTS } from "../../lib/texts";

const listClass = "space-y-1 text-sm";

export default function SummaryPage() {
  const router = useRouter();
  const selections = useGameStore((state) => state.selections);
  const resetGame = useGameStore((state) => state.resetGame);
  const [hostedSubmitStatus, setHostedSubmitStatus] = useState<
    "idle" | "sent" | "error"
  >("idle");

  const round1Ids = selections.round1 ?? [];
  const round2Ids = selections.round2 ?? [];
  const bonus1Ids = selections.bonus1 ?? [];
  const bonus2Ids = selections.bonus2 ?? [];

  const round1Used = sumCosts(round1Ids);
  const round2Used = sumCosts(round2Ids);
  const bonus1Used = sumCosts(bonus1Ids);
  const bonus2Used = sumCosts(bonus2Ids);

  const round1Buckets = getBucketTotals(round1Ids);
  const round2Buckets = getBucketTotals(round2Ids);
  const bonus1Buckets = getBucketTotals(bonus1Ids);
  const bonus2Buckets = getBucketTotals(bonus2Ids);

  const bonus1Info = getBonus1Total(bonus1Ids);
  const bonus2Total = getBonus2Total(bonus1Ids);

  const round1ToRound2 = diffSelections(round1Ids, round2Ids);
  const bonus2Diff = diffSelections(bonus1Ids, bonus2Ids);

  const selectedRound1 = getOptionsByIds(round1Ids);
  const selectedRound2 = getOptionsByIds(round2Ids);
  const selectedBonus1 = getOptionsByIds(bonus1Ids);
  const selectedBonus2 = getOptionsByIds(bonus2Ids);

  const hasData =
    selectedRound1.length ||
    selectedRound2.length ||
    selectedBonus1.length ||
    selectedBonus2.length;

  const bucketRows = useMemo(
    () => [
      { label: "Simpanan", key: "Simpanan" as const },
      { label: "Komitmen", key: "Komitmen" as const },
      { label: "Belanja", key: "Belanja" as const }
    ],
    []
  );

  useEffect(() => {
    const clientSession = getHostedClientSession();
    if (!clientSession || clientSession.role !== "participant" || !hasData) {
      return;
    }

    let isMounted = true;

    const submitSummary = async () => {
      const response = await fetch(
        `/api/sessions/${clientSession.code}/summary`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            participantId: clientSession.participantId,
            participantName: clientSession.participantName,
            selections,
            totals: {
              round1: round1Used,
              round2: round2Used,
              bonus1: bonus1Used,
              bonus2: bonus2Used
            },
            submittedAt: Date.now()
          })
        }
      );

      if (!isMounted) return;
      setHostedSubmitStatus(response.ok ? "sent" : "error");
    };

    submitSummary();

    return () => {
      isMounted = false;
    };
  }, [
    bonus1Used,
    bonus2Used,
    hasData,
    round1Used,
    round2Used,
    selections
  ]);

  return (
    <div className="px-5 pb-16 pt-8 md:px-10">
      <header className="max-w-6xl mx-auto space-y-4 reveal">
        <p className="text-sm uppercase tracking-[0.35em] text-sky">RUMUSAN</p>
        <h1 className="font-display text-4xl md:text-5xl">{TEXTS.title}</h1>
        <p className="text-base leading-relaxed">
          Ringkasan pilihan dan kesan daripada setiap pusingan.
        </p>
      </header>

      {!hasData && (
        <div className="max-w-3xl mx-auto mt-10 card-panel rounded-2xl p-6">
          <p className="text-base">Tiada data permainan untuk diringkaskan.</p>
          <div className="mt-4">
            <button
              className="button-primary px-6 py-2 rounded-full text-sm font-semibold"
              onClick={() => router.push("/")}
            >
              Kembali ke Menu Utama
            </button>
          </div>
        </div>
      )}

      {hasData && (
        <div className="max-w-6xl mx-auto mt-10 space-y-8">
          <section className="card-panel rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl">Pusingan 1</h2>
              <span className="text-sm font-semibold">
                Jumlah digunakan: {round1Used} / {ROUND_TOTALS.round1}
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {bucketRows.map((bucket) => (
                <div
                  key={bucket.label}
                  className="rounded-xl border border-ink/10 bg-white/70 px-4 py-3"
                >
                  <p className="text-xs uppercase tracking-[0.25em] text-sky">
                    {bucket.label}
                  </p>
                  <p className="font-display text-2xl">
                    {round1Buckets[bucket.key]}
                  </p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-sky">
                Pilihan
              </p>
              <ul className={listClass}>
                {selectedRound1.length ? (
                  selectedRound1.map((option) => (
                    <li key={option.id}>{option.name}</li>
                  ))
                ) : (
                  <li>Tiada pilihan direkodkan.</li>
                )}
              </ul>
            </div>
          </section>

          <section className="card-panel rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl">Pusingan 2</h2>
              <span className="text-sm font-semibold">
                Jumlah digunakan: {round2Used} / {ROUND_TOTALS.round2}
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {bucketRows.map((bucket) => (
                <div
                  key={bucket.label}
                  className="rounded-xl border border-ink/10 bg-white/70 px-4 py-3"
                >
                  <p className="text-xs uppercase tracking-[0.25em] text-sky">
                    {bucket.label}
                  </p>
                  <p className="font-display text-2xl">
                    {round2Buckets[bucket.key]}
                  </p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-sky">
                Pilihan
              </p>
              <ul className={listClass}>
                {selectedRound2.length ? (
                  selectedRound2.map((option) => (
                    <li key={option.id}>{option.name}</li>
                  ))
                ) : (
                  <li>Tiada pilihan direkodkan.</li>
                )}
              </ul>
            </div>
          </section>

          <section className="card-panel rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl">Pusingan Bonus 1</h2>
              <span className="text-sm font-semibold">
                Jumlah digunakan: {bonus1Used} / {bonus1Info.total}
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {bucketRows.map((bucket) => (
                <div
                  key={bucket.label}
                  className="rounded-xl border border-ink/10 bg-white/70 px-4 py-3"
                >
                  <p className="text-xs uppercase tracking-[0.25em] text-sky">
                    {bucket.label}
                  </p>
                  <p className="font-display text-2xl">
                    {bonus1Buckets[bucket.key]}
                  </p>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-ink/10 bg-white/70 px-4 py-3 text-sm">
              {bonus1Info.penaltyApplied
                ? `Penalti dikenakan: ${bonus1Info.reason}`
                : "Tiada penalti: Insurans Kesihatan dan Perubatan dipilih."}
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-sky">
                Pilihan
              </p>
              <ul className={listClass}>
                {selectedBonus1.length ? (
                  selectedBonus1.map((option) => (
                    <li key={option.id}>{option.name}</li>
                  ))
                ) : (
                  <li>Tiada pilihan direkodkan.</li>
                )}
              </ul>
            </div>
          </section>

          <section className="card-panel rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl">Pusingan Bonus 2</h2>
              <span className="text-sm font-semibold">
                Jumlah digunakan: {bonus2Used} / {bonus2Total}
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {bucketRows.map((bucket) => (
                <div
                  key={bucket.label}
                  className="rounded-xl border border-ink/10 bg-white/70 px-4 py-3"
                >
                  <p className="text-xs uppercase tracking-[0.25em] text-sky">
                    {bucket.label}
                  </p>
                  <p className="font-display text-2xl">
                    {bonus2Buckets[bucket.key]}
                  </p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-sky">
                Pilihan
              </p>
              <ul className={listClass}>
                {selectedBonus2.length ? (
                  selectedBonus2.map((option) => (
                    <li key={option.id}>{option.name}</li>
                  ))
                ) : (
                  <li>Tiada pilihan direkodkan.</li>
                )}
              </ul>
            </div>
          </section>

          <section className="card-panel rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-2xl">
              Perubahan Pusingan 1 ke Pusingan 2
            </h2>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-sky">
                Pilihan yang dibuang
              </p>
              <ul className={listClass}>
                {round1ToRound2.removed.length ? (
                  round1ToRound2.removed.map((option) => (
                    <li key={option.id}>{option.name}</li>
                  ))
                ) : (
                  <li>Tiada.</li>
                )}
              </ul>
            </div>
          </section>

          <section className="card-panel rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-2xl">
              Perubahan selepas Pusingan Bonus 2
            </h2>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-sky">
                Tambahan selepas +2
              </p>
              <ul className={listClass}>
                {bonus2Diff.added.length ? (
                  bonus2Diff.added.map((option) => (
                    <li key={option.id}>{option.name}</li>
                  ))
                ) : (
                  <li>Tiada tambahan direkodkan.</li>
                )}
              </ul>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-sky">
                Pilihan yang dibuang
              </p>
              <ul className={listClass}>
                {bonus2Diff.removed.length ? (
                  bonus2Diff.removed.map((option) => (
                    <li key={option.id}>{option.name}</li>
                  ))
                ) : (
                  <li>Tiada.</li>
                )}
              </ul>
            </div>
          </section>

          <div className="flex flex-wrap gap-3">
            {hostedSubmitStatus === "sent" && (
              <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
                Submitted to host
              </span>
            )}
            {hostedSubmitStatus === "error" && (
              <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-800">
                Host submission failed
              </span>
            )}
            <button
              className="button-secondary px-5 py-2 rounded-full text-sm"
              onClick={() => router.push("/")}
            >
              Main Menu
            </button>
            <button
              className="button-primary px-6 py-2 rounded-full text-sm font-semibold"
              onClick={() => {
                resetGame();
                router.push("/play");
              }}
            >
              Main Semula
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
