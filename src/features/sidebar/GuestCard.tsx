"use client";

import { Button } from "@/components/Button";
import { useToast } from "@/components/Toast";

export const ACCOUNTS_PLACEHOLDER = "Accounts aren't available yet. Your chats stay in this tab.";

export function GuestCard() {
  const { showToast } = useToast();

  return (
    <section
      aria-labelledby="guest-card-title"
      className="flex flex-col gap-6 rounded-lg border border-neutral-200 bg-white p-4"
    >
      <div className="flex flex-col gap-1">
        <h2 id="guest-card-title" className="text-sm font-medium text-neutral-900">
          Let’s create an account
        </h2>
        <p className="text-xs text-neutral-600">
          Save your chat history, share chat, and personalize your experience.
        </p>
      </div>
      {/* Accounts are out of scope for now: both buttons are placeholders. */}
      <div className="flex flex-col gap-1">
        <Button size="sm" onClick={() => showToast(ACCOUNTS_PLACEHOLDER)}>
          Sign in
        </Button>
        <Button size="sm" variant="tertiary" onClick={() => showToast(ACCOUNTS_PLACEHOLDER)}>
          Create account
        </Button>
      </div>
    </section>
  );
}
