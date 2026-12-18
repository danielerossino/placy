type Listener = (token: string) => void;

interface SessionTokenInput {
  searchQuery: string | null;
  placeDetailsId: string | null;
}

interface SessionTokenStore {
  getToken: () => string;
  start: () => void;
  update: (input: SessionTokenInput) => void;
  subscribe: (listener: Listener) => () => void;
}

const generateToken = (): string => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  // Fallback for non-secure contexts (http) where randomUUID is unavailable.
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16);
  });
};

/**
 * Framework-agnostic session token manager for the Places API.
 * Follows the Google guidelines:
 * - A new token is generated at startup.
 * - While the user types or selects a place, the token stays unchanged.
 * - Once a place was selected, a new token is generated as soon as the selection is
 *   cleared or the query changes (cleared or edited).
 *
 * Exposes the `getToken` + `subscribe` contract, so it can be bound to any reactive system.
 */
const createSessionTokenStore = (): SessionTokenStore => {
  let token = '';
  let prevQuery: string | null | undefined;
  let prevSelected: boolean | undefined;
  const listeners = new Set<Listener>();

  const setToken = (next: string) => {
    token = next;
    for (const listener of listeners) {
      listener(token);
    }
  };

  const start = () => {
    if (!token) {
      setToken(generateToken());
    }
  };

  const update = ({ searchQuery, placeDetailsId }: SessionTokenInput) => {
    start();
    const selected = Boolean(placeDetailsId);
    // The session ends with the place selection: whatever happens next (selection cleared,
    // query cleared or edited) belongs to a new session.
    const sessionEnded = prevSelected === true && (!selected || searchQuery !== prevQuery);
    prevQuery = searchQuery;
    prevSelected = selected;

    if (sessionEnded) {
      setToken(generateToken());
    }
  };

  const subscribe = (listener: Listener) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };

  return { getToken: () => token, start, update, subscribe };
};

export type { SessionTokenInput, SessionTokenStore };
export { createSessionTokenStore };
