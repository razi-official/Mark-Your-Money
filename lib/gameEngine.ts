import type { Bucket, Option, StepId } from "./types";
import { optionById } from "../data/markYourMoneyDataset";
import gameRules from "../shared/gameRules.json";

export const HEALTH_INSURANCE_ID = gameRules.healthInsuranceOptionId;

export const ROUND_TOTALS: Record<"round1" | "round2", number> = {
  round1: gameRules.roundTotals.round1,
  round2: gameRules.roundTotals.round2
};

export const STEP_ORDER: StepId[] = [
  "round1",
  "round2",
  "bonus1",
  "bonus2"
];

const isOption = (value: Option | undefined): value is Option => Boolean(value);

export const getOptionsByIds = (ids: string[]): Option[] =>
  ids.map((id) => optionById[id]).filter(isOption);

export const sumCosts = (ids: string[]): number =>
  getOptionsByIds(ids).reduce((total, option) => total + option.cost, 0);

export const getBucketTotals = (ids: string[]): Record<Bucket, number> => {
  const totals: Record<Bucket, number> = {
    Simpanan: 0,
    Komitmen: 0,
    Belanja: 0
  };

  getOptionsByIds(ids).forEach((option) => {
    totals[option.bucket] += option.cost;
  });

  return totals;
};

export const hasHealthInsurance = (ids: string[]): boolean =>
  ids.includes(HEALTH_INSURANCE_ID);

export const getBonus1Total = (ids: string[]) => {
  const insured = hasHealthInsurance(ids);
  const total = insured
    ? ROUND_TOTALS.round2
    : ROUND_TOTALS.round2 - gameRules.insurancePenaltyUnits;

  return {
    total,
    penaltyApplied: !insured,
    reason: insured
      ? ""
      : "Insurans Kesihatan dan Perubatan tidak dipilih."
  };
};

export const getBonus2Total = (bonus1Ids: string[]) =>
  getBonus1Total(bonus1Ids).total + gameRules.bonusIncomeUnits;

export const getStepTotal = (
  step: StepId,
  selections: Record<StepId, string[]>
): number => {
  if (step === "round1") {
    return ROUND_TOTALS.round1;
  }

  if (step === "round2") {
    return ROUND_TOTALS.round2;
  }

  if (step === "bonus1") {
    return getBonus1Total(selections.bonus1 ?? []).total;
  }

  return getBonus2Total(selections.bonus1 ?? []);
};

export const diffSelections = (prev: string[], next: string[]) => {
  const prevSet = new Set(prev);
  const nextSet = new Set(next);

  const removed = [...prevSet]
    .filter((id) => !nextSet.has(id))
    .map((id) => optionById[id])
    .filter(isOption);

  const added = [...nextSet]
    .filter((id) => !prevSet.has(id))
    .map((id) => optionById[id])
    .filter(isOption);

  return { added, removed };
};

export const costBoxes = (cost: number): string => {
  if (cost <= 0) {
    return "TIADA";
  }

  return Array.from({ length: cost }, () => "□").join(" ");
};
