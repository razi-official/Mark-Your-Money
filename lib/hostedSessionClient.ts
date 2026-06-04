import type { HostedClientSession } from "./hostedSessionTypes";

const storageKey = "mark-your-money-hosted-session";

export const getHostedClientSession = (): HostedClientSession | null => {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem(storageKey);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as HostedClientSession;
  } catch {
    window.localStorage.removeItem(storageKey);
    return null;
  }
};

export const saveHostedClientSession = (session: HostedClientSession) => {
  window.localStorage.setItem(storageKey, JSON.stringify(session));
};

export const clearHostedClientSession = () => {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(storageKey);
  }
};
