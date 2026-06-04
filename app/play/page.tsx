"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { categories } from "../../data/markYourMoneyDataset";
import { useGameStore } from "../../lib/gameStore";
import {
  costBoxes,
  getBonus1Total,
  getBucketTotals,
  getStepTotal,
  sumCosts
} from "../../lib/gameEngine";
import { TEXTS } from "../../lib/texts";
import type { Bucket, StepId } from "../../lib/types";

const stepContent: Record<StepId, { title: string; body: string }> = {
  round1: {
    title: TEXTS.round1Title,
    body: TEXTS.round1Body
  },
  round2: {
    title: TEXTS.round2Title,
    body: TEXTS.round2Body
  },
  bonus1: {
    title: TEXTS.bonus1Title,
    body: TEXTS.bonus1Body
  },
  bonus2: {
    title: TEXTS.bonus2Title,
    body: TEXTS.bonus2Body
  }
};

const steps: { id: StepId; label: string }[] = [
  { id: "round1", label: TEXTS.round1Title },
  { id: "round2", label: TEXTS.round2Title },
  { id: "bonus1", label: TEXTS.bonus1Title },
  { id: "bonus2", label: TEXTS.bonus2Title }
];

const getInitialOpen = () =>
  Object.fromEntries(categories.map((category) => [category.id, false]));

const bucketAccent: Record<Bucket, string> = {
  Simpanan: "border-l-sky/60",
  Komitmen: "border-l-accent/60",
  Belanja: "border-l-sand/70"
};

export default function PlayPage() {
  const router = useRouter();
  const currentStep = useGameStore((state) => state.currentStep);
  const selections = useGameStore((state) => state.selections);
  const toggleOption = useGameStore((state) => state.toggleOption);
  const goToNextStep = useGameStore((state) => state.goToNextStep);
  const resetGame = useGameStore((state) => state.resetGame);

  const currentSelections = selections[currentStep] ?? [];
  const totalAllowed = getStepTotal(currentStep, selections);
  const used = sumCosts(currentSelections);
  const bucketTotals = getBucketTotals(currentSelections);
  const bonus1Info = getBonus1Total(selections.bonus1 ?? []);
  const isBonusRound = currentStep === "bonus1" || currentStep === "bonus2";
  const [openCategories, setOpenCategories] = useState<Record<string, boolean>>(
    getInitialOpen
  );

  const tokenCount = Math.max(totalAllowed, used);
  const totalForBars = Math.max(used, 1);

  const selectedSet = useMemo(
    () => new Set(currentSelections),
    [currentSelections]
  );

  const stepIndex = steps.findIndex((step) => step.id === currentStep);

  const handleNext = () => {
    if (currentStep === "bonus2") {
      router.push("/summary");
      return;
    }

    goToNextStep();
  };

  useEffect(() => {
    setOpenCategories(getInitialOpen());
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentStep]);

  return (
    <div className="px-5 pb-40 pt-8 md:px-10">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4 reveal">
          <div>
            <p className="text-xs uppercase tracking-[0.45em] text-sky">
              MARK YOUR MONEY!
            </p>
            <h1 className="font-display text-4xl md:text-5xl">
              {stepContent[currentStep].title}
            </h1>
          </div>
          <div className="rounded-full bg-ink text-paper px-5 py-2 text-xs uppercase tracking-[0.3em] shadow-punch">
            {stepContent[currentStep].title}
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] items-start">
          <section
            className={`rounded-2xl p-6 space-y-6 reveal ${
              isBonusRound
                ? "relative overflow-hidden border border-ink/10 bg-ink text-paper shadow-punch"
                : "card-panel"
            }`}
          >
            {isBonusRound && (
              <>
                <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-accent/30 blur-2xl" />
                <div className="absolute -bottom-16 left-10 h-36 w-36 rounded-full bg-sand/20 blur-2xl" />
              </>
            )}
            <div className="relative z-10 flex items-start gap-4">
              <div
                className={`h-12 w-12 rounded-2xl flex items-center justify-center font-display text-2xl ${
                  isBonusRound
                    ? "bg-accent text-ink"
                    : "bg-accent/15 text-accent"
                }`}
              >
                {stepIndex + 1}
              </div>
              <div className="space-y-2">
                <h2
                  className={`font-display ${
                    isBonusRound ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"
                  }`}
                >
                  {stepContent[currentStep].title}
                </h2>
                <p
                  className={`text-base leading-relaxed ${
                    isBonusRound ? "text-paper/90" : ""
                  }`}
                >
                  {stepContent[currentStep].body}
                </p>
              </div>
            </div>

            {currentStep === "round1" && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
                  <h3 className="font-display text-xl">{TEXTS.caraBermainTitle}</h3>
                  <p className="text-sm leading-relaxed">{TEXTS.caraBermainBody}</p>
                </div>
                <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
                  <h4 className="font-display text-lg">{TEXTS.discussion1Title}</h4>
                  <ul className="space-y-1 text-sm list-none">
                    {TEXTS.discussion1Bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {currentStep === "round2" && (
              <div className="rounded-2xl border border-ink/10 bg-white/70 p-4">
                <h4 className="font-display text-lg">{TEXTS.discussion2Title}</h4>
                <ul className="space-y-1 text-sm list-none">
                  {TEXTS.discussion2Bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <section className="card-panel rounded-2xl p-6 space-y-5 reveal">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.3em] text-sky">
                Peta Pusingan
              </p>
              <span className="text-sm font-semibold">
                Jumlah: {used} / {totalAllowed}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`h-9 w-9 rounded-full flex items-center justify-center text-xs font-semibold ${
                      index <= stepIndex
                        ? "bg-accent text-ink"
                        : "bg-ink/10 text-ink/60"
                    }`}
                  >
                    {index + 1}
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`h-[2px] w-6 ${
                        index < stepIndex ? "bg-accent" : "bg-ink/15"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-sky">
                Token Bajet
              </p>
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: tokenCount }).map((_, index) => (
                  <span
                    key={`token-${index}`}
                    className={`h-3 w-3 rounded-full border ${
                      index < used
                        ? index >= totalAllowed
                          ? "bg-accentSoft border-accentSoft"
                          : `bg-accent border-accent ${
                              index === used - 1
                                ? "motion-safe:animate-pulse"
                                : ""
                            }`
                        : "bg-white/70 border-ink/15"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="h-3 w-full overflow-hidden rounded-full bg-ink/10">
                <div className="flex h-full">
                  <span
                    className="bg-sky/70"
                    style={{
                      width: `${(bucketTotals.Simpanan / totalForBars) * 100}%`
                    }}
                  />
                  <span
                    className="bg-accent/80"
                    style={{
                      width: `${(bucketTotals.Komitmen / totalForBars) * 100}%`
                    }}
                  />
                  <span
                    className="bg-sand/80"
                    style={{
                      width: `${(bucketTotals.Belanja / totalForBars) * 100}%`
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-3">
              {([
                { label: "Simpanan", value: bucketTotals.Simpanan },
                { label: "Komitmen", value: bucketTotals.Komitmen },
                { label: "Belanja", value: bucketTotals.Belanja }
              ] as const).map((bucket) => (
                <div
                  key={bucket.label}
                  className="rounded-xl border border-ink/10 bg-white/70 px-4 py-3"
                >
                  <p className="text-xs uppercase tracking-[0.25em] text-sky">
                    {bucket.label}
                  </p>
                  <p className="font-display text-2xl">{bucket.value}</p>
                </div>
              ))}
            </div>

            {currentStep === "bonus1" && (
              <div className="rounded-xl border border-ink/10 bg-white/70 px-4 py-3 text-sm">
                {bonus1Info.penaltyApplied
                  ? "Penalti dikenakan: keluarkan 1 (Insurans Kesihatan dan Perubatan tidak dipilih)."
                  : "Tiada penalti: Insurans Kesihatan dan Perubatan dipilih."}
              </div>
            )}

            {currentStep === "bonus2" && (
              <div className="rounded-xl border border-ink/10 bg-white/70 px-4 py-3 text-sm">
                Kenaikan +2 telah ditambah kepada jumlah yang tersedia.
              </div>
            )}

          </section>
        </div>

        <section className="grid gap-5">
          {categories.map((category) => {
            const selectedOptions = category.groups.flatMap((group) =>
              group.options.filter((option) => selectedSet.has(option.id))
            );
            const previewOptions = selectedOptions.slice(0, 3);
            const hasMulti = category.groups.some((group) => group.rule === "multi");
            const categoryCost = selectedOptions.reduce(
              (total, option) => total + option.cost,
              0
            );
            const isOpen = openCategories[category.id];

            return (
              <div
                key={category.id}
                className={`card-panel rounded-2xl border-l-4 p-5 md:p-6 space-y-4 reveal ${bucketAccent[category.bucket]}`}
              >
                <button
                  className="flex w-full items-center justify-between gap-4 text-left"
                  onClick={() =>
                    setOpenCategories((prev) => {
                      const next = getInitialOpen();
                      next[category.id] = !prev[category.id];
                      return next;
                    })
                  }
                >
                  <div>
                    <h2 className="font-display text-2xl text-ink">
                      {category.name}
                    </h2>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-xs uppercase tracking-[0.3em] text-sky">
                      {category.bucket}
                    </span>
                    {hasMulti && (
                      <span className="rounded-full bg-ink/5 px-3 py-1 text-xs">
                        Pilihan pelbagai
                      </span>
                    )}
                    {hasMulti && (
                      <span className="rounded-full bg-ink/5 px-3 py-1 text-xs">
                        Dipilih {selectedOptions.length}
                      </span>
                    )}
                    <span className="rounded-full bg-ink/5 px-3 py-1 text-xs">
                      Kos {categoryCost}
                    </span>
                    <span className="font-display text-xl">
                      {isOpen ? "-" : "+"}
                    </span>
                  </div>
                </button>

                {!isOpen && (
                  <div className="flex flex-wrap gap-2">
                    {previewOptions.length ? (
                      <>
                        {previewOptions.map((option) => (
                          <span
                            key={option.id}
                            className="rounded-full bg-ink/5 px-3 py-1 text-xs"
                          >
                            {option.name}
                          </span>
                        ))}
                        {selectedOptions.length > previewOptions.length && (
                          <span className="rounded-full bg-ink/5 px-3 py-1 text-xs">
                            +{selectedOptions.length - previewOptions.length}
                          </span>
                        )}
                      </>
                    ) : null}
                  </div>
                )}

                {isOpen && (
                  <div className="space-y-4">
                    {category.groups.map((group) => (
                      <div key={group.id} className="space-y-3">
                        {category.groups.length > 1 && (
                          <p className="text-xs uppercase tracking-[0.25em] text-sky">
                            {group.name}
                          </p>
                        )}
                        <div className="grid gap-3 md:grid-cols-2">
                          {group.options.map((option) => {
                            const isSelected = selectedSet.has(option.id);
                            return (
                              <button
                                key={option.id}
                                className={`rounded-2xl border px-4 py-4 text-left transition shadow-card hover:-translate-y-1 hover:shadow-punch ${
                                  isSelected
                                    ? "border-accent bg-accent/10"
                                    : "border-ink/10 bg-white/70 hover:border-ink/30"
                                }`}
                                onClick={() =>
                                  toggleOption(currentStep, option.id)
                                }
                              >
                                <div className="flex items-start justify-between gap-4">
                                  <div>
                                    <span className="text-sm leading-snug">
                                      {option.name}
                                    </span>
                                  </div>
                                  <span className="font-display text-base text-ink">
                                    {costBoxes(option.cost)}
                                  </span>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-4">
        <div className="card-panel mx-auto max-w-6xl rounded-2xl px-5 py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display text-xl">
                {stepContent[currentStep].title}
              </span>
              <span className="text-sm font-semibold text-sky">
                Jumlah: {used} / {totalAllowed}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-ink/5 px-3 py-1 text-xs uppercase tracking-[0.25em]">
                Simpanan {bucketTotals.Simpanan}
              </span>
              <span className="rounded-full bg-ink/5 px-3 py-1 text-xs uppercase tracking-[0.25em]">
                Komitmen {bucketTotals.Komitmen}
              </span>
              <span className="rounded-full bg-ink/5 px-3 py-1 text-xs uppercase tracking-[0.25em]">
                Belanja {bucketTotals.Belanja}
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                className="button-secondary px-4 py-2 rounded-full text-sm"
                onClick={() => {
                  resetGame();
                  router.push("/");
                }}
              >
                Main Menu
              </button>
              <button
                className="button-primary px-6 py-2 rounded-full text-sm font-semibold shadow-punch transition"
                onClick={handleNext}
              >
                {currentStep === "bonus2" ? "Lihat Ringkasan" : "Seterusnya"}
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
