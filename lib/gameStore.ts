"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { StepId } from "./types";
import { groupMetaById, optionById } from "../data/markYourMoneyDataset";
import { STEP_ORDER } from "./gameEngine";

const createEmptySelections = (): Record<StepId, string[]> => ({
  round1: [],
  round2: [],
  bonus1: [],
  bonus2: []
});

type GameState = {
  currentStep: StepId;
  selections: Record<StepId, string[]>;
  setStep: (step: StepId) => void;
  toggleOption: (step: StepId, optionId: string) => void;
  goToNextStep: () => void;
  resetGame: () => void;
};

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      currentStep: "round1",
      selections: createEmptySelections(),
      setStep: (step) => set({ currentStep: step }),
      toggleOption: (step, optionId) => {
        const option = optionById[optionId];
        if (!option) {
          return;
        }

        const groupMeta = groupMetaById[option.groupId];
        if (!groupMeta) {
          return;
        }
        const selected = new Set(get().selections[step] ?? []);

        if (groupMeta.rule === "single") {
          const alreadySelected = selected.has(optionId);
          groupMeta.optionIds.forEach((id) => selected.delete(id));

          if (!alreadySelected) {
            selected.add(optionId);
          }
        } else {
          if (selected.has(optionId)) {
            selected.delete(optionId);
          } else {
            selected.add(optionId);
          }
        }

        set({
          selections: {
            ...get().selections,
            [step]: Array.from(selected)
          }
        });
      },
      goToNextStep: () => {
        const current = get().currentStep;
        const index = STEP_ORDER.indexOf(current);
        if (index === -1 || index >= STEP_ORDER.length - 1) {
          return;
        }

        const nextStep = STEP_ORDER[index + 1];
        const selections = get().selections;
        const nextExisting = selections[nextStep];
        const seeded = nextExisting.length
          ? nextExisting
          : [...(selections[current] ?? [])];

        set({
          currentStep: nextStep,
          selections: {
            ...selections,
            [nextStep]: seeded
          }
        });
      },
      resetGame: () =>
        set({ currentStep: "round1", selections: createEmptySelections() })
    }),
    {
      name: "mark-your-money-game",
      storage: createJSONStorage(() => localStorage)
    }
  )
);
