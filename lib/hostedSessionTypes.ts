import type { StepId } from "./types";

export type HostedSessionStatus = "waiting" | "running" | "ended";
export type HostedSessionRole = "host" | "participant";

export type HostedParticipant = {
  id: string;
  name: string;
  joinedAt: number;
};

export type HostedSummary = {
  participantId: string;
  participantName: string;
  selections: Record<StepId, string[]>;
  totals: {
    round1: number;
    round2: number;
    bonus1: number;
    bonus2: number;
  };
  submittedAt: number;
};

export type HostedSessionSnapshot = {
  code: string;
  status: HostedSessionStatus;
  hostName: string;
  createdAt: number;
  participants: HostedParticipant[];
  summaries: HostedSummary[];
};

export type HostedClientSession = {
  code: string;
  participantId: string;
  participantName: string;
  role: HostedSessionRole;
};
