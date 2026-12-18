import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { FiEye, FiEyeOff, FiKey, FiTrash2, FiX } from "react-icons/fi";
import { MdLightMode, MdDarkMode } from "react-icons/md";
import { HiAdjustmentsVertical } from "react-icons/hi2";
import { useGeminiApiKey } from "../hooks/useGeminiApiKey";
import type { Theme } from "../hooks/useTheme";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
}

const SettingsModal = ({
  isOpen,
  onClose,
  theme,
  onThemeChange,
}: SettingsModalProps) => {
  const { apiKey, hasApiKey, setApiKey, clearApiKey } = useGeminiApiKey();
  const [keyInput, setKeyInput] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setKeyInput(apiKey);
      setShowKey(false);
      setStatusMessage(null);
    }
  }, [isOpen, apiKey]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => {
        document.removeEventListener("keydown", handleEscape);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSaveApiKey = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = keyInput.trim();
    if (!trimmed) {
      clearApiKey();
      setStatusMessage("API key removed.");
      return;
    }

    setApiKey(trimmed);
    setKeyInput(trimmed);
    setStatusMessage("API key saved in this browser.");
  };

  const handleRemoveApiKey = () => {
    clearApiKey();
    setKeyInput("");
    setStatusMessage("API key removed.");
  };

  const themeOptions: { value: Theme; label: string; icon: ReactNode }[] = [
    {
      value: "system",
      label: "System",
      icon: <HiAdjustmentsVertical className="size-5" />,
    },
    {
      value: "light",
      label: "Light",
      icon: <MdLightMode className="size-5" />,
    },
    {
      value: "dark",
      label: "Dark",
      icon: <MdDarkMode className="size-5" />,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 px-4 py-4 backdrop-blur-sm sm:items-center sm:py-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="my-auto max-h-full w-full max-w-md overflow-y-auto rounded-3xl border border-white/10 bg-bg-background p-5 text-left backdrop-blur-xl sm:p-8">
        {/* Header */}
        <div className="relative mb-8">
          <button
            type="button"
            aria-label="Close modal"
            className="absolute right-0 top-0 flex size-11 items-center justify-center rounded-full border border-border-color bg-bg-surface/90 text-text-muted transition-colors hover:bg-bg-surface-hover hover:text-text-primary"
            onClick={onClose}
          >
            <FiX className="size-5" />
          </button>
          <div className="text-center">
            <div className="mb-3 inline-block rounded-2xl bg-accent-primary/10 p-3">
              <HiAdjustmentsVertical className="size-6 text-accent-primary" />
            </div>
            <h2 className="text-2xl font-bold text-text-primary">Settings</h2>
            <p className="mt-2 text-sm text-text-muted">
              Customize your experience
            </p>
          </div>
        </div>

        {/* Settings Content */}
        <div className="space-y-6">
          {/* Gemini API Key Section */}
          <form onSubmit={handleSaveApiKey} className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-text-primary opacity-80">
                <FiKey className="size-4 text-accent-primary" />
                Gemini API Key
              </h3>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  hasApiKey
                    ? "bg-emerald-500/10 text-emerald-500"
                    : "bg-bg-surface text-text-muted"
                }`}
              >
                {hasApiKey ? "Saved" : "Not set"}
              </span>
            </div>

            <p className="text-xs leading-5 text-text-muted">
              Required to generate quizzes. Stored locally in your browser and
              never saved to our database. Get a key from{" "}
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
                className="font-medium text-accent-primary underline underline-offset-2 hover:text-accent-hover"
              >
                Google AI Studio
              </a>
              .
            </p>

            <div className="relative">
              <input
                type={showKey ? "text" : "password"}
                id="gemini-api-key"
                value={keyInput}
                onChange={(event) => {
                  setKeyInput(event.target.value);
                  setStatusMessage(null);
                }}
                placeholder="AIza..."
                autoComplete="off"
                spellCheck={false}
                className="h-11 w-full rounded-xl border border-border-color bg-bg-surface pl-3.5 pr-11 text-sm text-text-primary outline-none transition placeholder:text-text-muted/60 focus:border-accent-primary"
              />
              <button
                type="button"
                aria-label={showKey ? "Hide API key" : "Show API key"}
                onClick={() => setShowKey((prev) => !prev)}
                className="absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-lg text-text-muted transition hover:bg-bg-surface-hover hover:text-text-primary"
              >
                {showKey ? (
                  <FiEyeOff className="size-4" />
                ) : (
                  <FiEye className="size-4" />
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="submit"
                className="inline-flex min-h-10 flex-1 items-center justify-center rounded-xl bg-accent-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-accent-hover"
              >
                Save API key
              </button>
              {hasApiKey && (
                <button
                  type="button"
                  onClick={handleRemoveApiKey}
                  className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-border-color bg-bg-surface px-3.5 py-2 text-sm font-medium text-text-muted transition hover:border-rose-500/30 hover:bg-rose-500/10 hover:text-rose-500"
                >
                  <FiTrash2 className="size-4" />
                  Remove
                </button>
              )}
            </div>

            {statusMessage && (
              <p
                role="status"
                className="text-xs font-medium text-emerald-500"
              >
                {statusMessage}
              </p>
            )}
          </form>

          {/* Theme Selection Section */}
          <div className="space-y-3 border-t border-border-color pt-6">
            <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wide opacity-80">
              Appearance
            </h3>
            <div className="grid w-full grid-cols-3 items-stretch gap-2 sm:gap-3">
              {themeOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={theme === option.value}
                  onClick={() => onThemeChange(option.value)}
                  className={`group relative flex min-w-0 flex-col items-center gap-2 rounded-2xl border-2 p-3 transition-colors duration-200 sm:p-5 ${
                    theme === option.value
                      ? "border-accent-primary bg-accent-primary/10"
                      : "border-border-color bg-bg-surface/50 hover:border-accent-primary/40 hover:bg-bg-surface-hover"
                  }`}
                >
                  <div
                    className={`rounded-lg p-2 transition-colors ${
                      theme === option.value
                        ? "bg-accent-primary/20 text-accent-primary"
                        : "bg-bg-surface text-text-muted group-hover:bg-bg-surface-hover group-hover:text-text-primary"
                    }`}
                  >
                    {option.icon}
                  </div>
                  <span
                    className={`text-xs font-medium transition-colors ${
                      theme === option.value
                        ? "text-text-primary"
                        : "text-text-muted group-hover:text-text-primary"
                    }`}
                  >
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-border-color bg-bg-surface px-6 py-3 text-sm font-medium text-text-primary transition-all hover:bg-bg-surface-hover"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
