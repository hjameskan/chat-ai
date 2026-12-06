"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

const TOAST_DURATION_MS = 4000;

type ToastContextValue = { showToast: (message: string) => void };

const ToastContext = createContext<ToastContextValue | null>(null);

// Design: "Toast notification", a red pill used for errors not tied to an input field.
export function ToastMessage({ children }: { children: ReactNode }) {
  return (
    <p className="w-fit rounded-full bg-red-50 px-2 py-1 text-sm font-medium text-red-600">
      {children}
    </p>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const showToast = useCallback((next: string) => {
    clearTimeout(timer.current);
    setMessage(next);
    timer.current = setTimeout(() => setMessage(null), TOAST_DURATION_MS);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div
        role="alert"
        className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-4"
      >
        {message && <ToastMessage>{message}</ToastMessage>}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside <ToastProvider>.");
  return context;
}
