"use client";

import { useState, type FormEvent } from "react";
import { RiArrowRightLine, RiQuestionLine } from "react-icons/ri";
import { Button, buttonClasses } from "@/components/Button";
import { Input } from "@/components/Input";
import { Modal } from "@/components/Modal";
import { useToast } from "@/components/Toast";
import { Tooltip } from "@/components/Tooltip";
import { validateApiKey } from "@/lib/openai";
import { ApiKeyFaq } from "./ApiKeyFaq";

export const INVALID_KEY_MESSAGE = "Invalid API key. Check that it is still valid";

type ApiKeyModalProps = {
  open: boolean;
  /** Show the invalid-key error straight away (a saved key stopped working). */
  initialError?: boolean;
  onCancel: () => void;
  onSave: (apiKey: string) => void;
};

export function ApiKeyModal({ open, initialError = false, onCancel, onSave }: ApiKeyModalProps) {
  return (
    <Modal
      open={open}
      onClose={onCancel}
      size="lg"
      title="Enter Your OpenAI API Key"
      titleClassName="text-2xl"
      showClose={false}
      description="You need an OpenAI API Key to use this app. Your API Key will be stored locally on your browser."
    >
      {/* Remount the form each time the popup opens so it starts empty. */}
      {open && <ApiKeyForm initialError={initialError} onCancel={onCancel} onSave={onSave} />}
    </Modal>
  );
}

function ApiKeyForm({ initialError, onCancel, onSave }: Omit<ApiKeyModalProps, "open">) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(initialError ? INVALID_KEY_MESSAGE : "");
  const [checking, setChecking] = useState(false);
  const { showToast } = useToast();

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const key = value.trim();
    if (!key) {
      setError("Enter your API key");
      return;
    }
    setChecking(true);
    try {
      if (await validateApiKey(key)) onSave(key);
      else setError(INVALID_KEY_MESSAGE);
    } catch {
      showToast("Couldn't reach OpenAI to check the key. Please try again.");
    } finally {
      setChecking(false);
    }
  }

  return (
    <div className="flex flex-col gap-12">
      <form onSubmit={onSubmit} className="flex flex-col gap-6" noValidate>
        <Input
          label="OpenAI API key"
          hideLabel
          type="password"
          autoComplete="off"
          spellCheck={false}
          placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            setError("");
          }}
          error={error || undefined}
          trailing={
            <Tooltip label="Starts with sk-">
              <RiQuestionLine className="size-4 text-neutral-400" aria-hidden />
            </Tooltip>
          }
        />
        <div className="flex flex-col gap-3">
          <a
            href="https://platform.openai.com/api-keys"
            target="_blank"
            rel="noreferrer"
            className={buttonClasses({ variant: "link", size: "lg", className: "self-center" })}
          >
            <span className="px-0.5">Go to Open AI to get your API key</span>
            <RiArrowRightLine className="size-5" aria-hidden />
          </a>
          <div className="flex gap-3 [&>*]:flex-1">
            <Button variant="secondary" size="lg" onClick={onCancel}>
              Cancel
            </Button>
            <Button type="submit" size="lg" disabled={checking}>
              {checking ? "Checking…" : "Save"}
            </Button>
          </div>
        </div>
      </form>
      <ApiKeyFaq />
    </div>
  );
}
