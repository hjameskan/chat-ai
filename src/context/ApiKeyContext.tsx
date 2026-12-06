"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { ApiKeyModal } from "@/features/apikey/ApiKeyModal";
import { readItem, STORAGE_KEYS, writeItem } from "@/lib/storage";

type Pending = { run: (apiKey: string) => void; cancel?: () => void };

type ApiKeyContextValue = {
  apiKey: string | null;
  /**
   * Runs `run` with the saved key. With no key, opens the key popup first and
   * runs it after a valid key is saved, or calls `cancel` if the visitor cancels.
   */
  withApiKey: (run: (apiKey: string) => void, cancel?: () => void) => void;
  /** The saved key was rejected: forget it and ask for a new one. */
  rejectApiKey: (retry?: (apiKey: string) => void) => void;
};

const ApiKeyContext = createContext<ApiKeyContextValue | null>(null);

export function ApiKeyProvider({ children }: { children: ReactNode }) {
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [modal, setModal] = useState<{ open: boolean; error: boolean }>({
    open: false,
    error: false,
  });
  const pending = useRef<Pending | null>(null);

  useEffect(() => {
    // Read after mount: storage doesn't exist while the page is pre-rendered.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from storage
    setApiKey(readItem("local", STORAGE_KEYS.apiKey));
  }, []);

  const withApiKey = useCallback(
    (run: (key: string) => void, cancel?: () => void) => {
      if (apiKey) {
        run(apiKey);
        return;
      }
      pending.current = { run, cancel };
      setModal({ open: true, error: false });
    },
    [apiKey],
  );

  const rejectApiKey = useCallback((retry?: (key: string) => void) => {
    writeItem("local", STORAGE_KEYS.apiKey, null);
    setApiKey(null);
    pending.current = retry ? { run: retry } : null;
    setModal({ open: true, error: true });
  }, []);

  function onSave(key: string) {
    writeItem("local", STORAGE_KEYS.apiKey, key);
    setApiKey(key);
    setModal({ open: false, error: false });
    const next = pending.current;
    pending.current = null;
    next?.run(key);
  }

  function onCancel() {
    setModal({ open: false, error: false });
    const next = pending.current;
    pending.current = null;
    next?.cancel?.();
  }

  return (
    <ApiKeyContext.Provider value={{ apiKey, withApiKey, rejectApiKey }}>
      {children}
      <ApiKeyModal
        open={modal.open}
        initialError={modal.error}
        onCancel={onCancel}
        onSave={onSave}
      />
    </ApiKeyContext.Provider>
  );
}

export function useApiKey() {
  const context = useContext(ApiKeyContext);
  if (!context) throw new Error("useApiKey must be used inside <ApiKeyProvider>.");
  return context;
}
