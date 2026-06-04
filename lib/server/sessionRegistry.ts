import type {
  HostedParticipant,
  HostedSessionSnapshot,
  HostedSessionStatus,
  HostedSummary
} from "../hostedSessionTypes";

type StoredSession = HostedSessionSnapshot;

const sessions = new Map<string, StoredSession>();

const makeCode = () => {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return code;
};

const makeId = () =>
  `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

const cloneSession = (session: StoredSession): HostedSessionSnapshot => ({
  ...session,
  participants: session.participants.map((participant) => ({ ...participant })),
  summaries: session.summaries.map((summary) => ({
    ...summary,
    selections: {
      round1: [...summary.selections.round1],
      round2: [...summary.selections.round2],
      bonus1: [...summary.selections.bonus1],
      bonus2: [...summary.selections.bonus2]
    },
    totals: { ...summary.totals }
  }))
});

export const createHostedSession = (hostName: string) => {
  let code = makeCode();
  while (sessions.has(code)) {
    code = makeCode();
  }

  const host: HostedParticipant = {
    id: `host_${makeId()}`,
    name: hostName,
    joinedAt: Date.now()
  };

  const session: StoredSession = {
    code,
    status: "waiting",
    hostName,
    createdAt: Date.now(),
    participants: [host],
    summaries: []
  };

  sessions.set(code, session);

  return { session: cloneSession(session), participant: host };
};

export const getHostedSession = (code: string) => {
  const session = sessions.get(code.toUpperCase());
  return session ? cloneSession(session) : null;
};

export const joinHostedSession = (code: string, name: string) => {
  const session = sessions.get(code.toUpperCase());
  if (!session || session.status === "ended") {
    return null;
  }

  const participant: HostedParticipant = {
    id: `p_${makeId()}`,
    name,
    joinedAt: Date.now()
  };

  session.participants.push(participant);
  return { session: cloneSession(session), participant };
};

export const updateHostedSessionStatus = (
  code: string,
  status: HostedSessionStatus
) => {
  const session = sessions.get(code.toUpperCase());
  if (!session) {
    return null;
  }

  session.status = status;
  return cloneSession(session);
};

export const saveHostedSummary = (code: string, summary: HostedSummary) => {
  const session = sessions.get(code.toUpperCase());
  if (!session) {
    return null;
  }

  const index = session.summaries.findIndex(
    (item) => item.participantId === summary.participantId
  );

  if (index === -1) {
    session.summaries.push(summary);
  } else {
    session.summaries[index] = summary;
  }

  return cloneSession(session);
};
