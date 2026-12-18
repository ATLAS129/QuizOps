import { useSyncExternalStore } from "react";

const STORAGE_KEY = "gemini_api_key";
const CHANGE_EVENT = "gemini-api-key-change";

export const getStoredGeminiApiKey = (): string => {
  if (typeof window === "undefined") return "";
  return window.localStorage.getItem(STORAGE_KEY)?.trim() ?? "";
};

export const setStoredGeminiApiKey = (apiKey: string): void => {
  if (typeof window === "undefined") return;
  const trimmed = apiKey.trim();
  if (trimmed) {
    window.localStorage.setItem(STORAGE_KEY, trimmed);
  } else {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

export const clearStoredGeminiApiKey = (): void => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new Event(CHANGE_EVENT));
};

const subscribe = (callback: () => void) => {
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) {
      callback();
    }
  };

  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener("storage", handleStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener("storage", handleStorage);
  };
};

export const useGeminiApiKey = () => {
  const apiKey = useSyncExternalStore(
    subscribe,
    getStoredGeminiApiKey,
    () => "",
  );

  return {
    apiKey,
    hasApiKey: Boolean(apiKey),
    setApiKey: setStoredGeminiApiKey,
    clearApiKey: clearStoredGeminiApiKey,
  };
};
