"use client";

import { useMemo } from "react";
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
import type { StepId } from "../../lib/types";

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
  const remaining = totalAllowed - used;
  const bucketTotals = getBucketTotals(currentSelections);
  const overBudget = used > totalAllowed;
  const bonus1Info = getBonus1Total(selections.bonus1 ?? []);

  const selectedSet = useMemo(
    () => new Set(currentSelections),
    [currentSelections]
  );

  const handleNext = () => {
    if (currentStep === "bonus2") {
      router.push("/summary");
      return;
    }

    goToNextStep();
  };

  return (
    <div className="px-5 pb-16 pt-8 md:px-10">
      <header className="max-w-6xl mx-auto grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 reveal">
          <p className="text-sm uppercase tracking-[0.35em] text-sky">MARK YOUR MONEY!</p>
          <h1 className="font-display text-4xl md:text-5xl">
            {stepContent[currentStep].title}
          </h1>
          <p className="text-lg leading-relaxed">{stepContent[currentStep].body}</p>
          {currentStep === "round1" && (
            <div className="space-y-4">
              <div>
                <h2 className="font-display text-2xl">{TEXTS.caraBermainTitle}</h2>
                <p className="text-base leading-relaxed">{TEXTS.caraBermainBody}</p>
              </div>
              <div>
                <h3 className="font-display text-xl">{TEXTS.discussion1Title}</h3>
                <ul className="space-y-1 text-sm list-none">
                  {TEXTS.discussion1Bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          {currentStep === "round2" && (
            <div>
              <h3 className="font-display text-xl">{TEXTS.discussion2Title}</h3>
              <ul className="space-y-1 text-sm list-none">
                {TEXTS.discussion2Bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="card-panel rounded-2xl p-6 space-y-4 reveal">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.3em] text-sky">
              Status Bajet
            </p>
            <span className="text-sm font-semibold">
              Baki: {remaining} / {totalAllowed}
            </span>
          </div>

          <div className="grid gap-3">
            <div className="flex items-center justify-between rounded-xl bg-white/70 px-4 py-3">
              <span className="text-sm uppercase tracking-[0.2em] text-sky">
                Simpanan
              </span>
              <span className="font-display text-2xl">
                {bucketTotals.Simpanan}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-white/70 px-4 py-3">
              <span className="text-sm uppercase tracking-[0.2em] text-sky">
                Komitmen
              </span>
              <span className="font-display text-2xl">
                {bucketTotals.Komitmen}
              </span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-white/70 px-4 py-3">
              <span className="text-sm uppercase tracking-[0.2em] text-sky">
                Belanja
              </span>
              <span className="font-display text-2xl">
                {bucketTotals.Belanja}
              </span>
            </div>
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

          {overBudget && (
            <p className="text-sm text-red-700">
              Jumlah digunakan melebihi jumlah yang tersedia.
            </p>
          )}

          {!overBudget && used !== totalAllowed && (
            <p className="text-sm text-sky">
              Sasaran terbaik adalah menggunakan jumlah tepat.
            </p>
          )}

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
              className="button-primary px-6 py-2 rounded-full text-sm font-semibold shadow-punch transition disabled:opacity-40 disabled:cursor-not-allowed"
              onClick={handleNext}
              disabled={overBudget}
            >
              {currentStep === "bonus2" ? "Lihat Ringkasan" : "Seterusnya"}
            </button>
          </div>
        </div>
      </header>

      <section className="max-w-6xl mx-auto mt-12 grid gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="card-panel rounded-2xl p-5 md:p-6 space-y-4 reveal"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl text-ink">
                {category.name}
              </h2>
              <span className="text-xs uppercase tracking-[0.35em] text-sky">
                {category.bucket}
              </span>
            </div>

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
                        className={`rounded-xl border px-4 py-3 text-left transition shadow-card ${
                          isSelected
                            ? "border-accent bg-accent/10"
                            : "border-ink/10 bg-white/70 hover:border-ink/30"
                        }`}
                        onClick={() => toggleOption(currentStep, option.id)}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <span className="text-sm leading-snug">
                            {option.name}
                          </span>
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
        ))}
      </section>

      <div className="max-w-6xl mx-auto mt-10 flex justify-center">
        <button
          className="button-primary px-8 py-3 rounded-full text-sm font-semibold shadow-punch transition"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Selesai
        </button>
      </div>
    </div>
  );
}
