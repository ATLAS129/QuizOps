import { apiFetch } from "../lib/fetchClient";
import { getStoredGeminiApiKey } from "../hooks/useGeminiApiKey";

const getGeminiKeyHeader = () => {
  const apiKey = getStoredGeminiApiKey();
  if (!apiKey) {
    throw new Error("Please add your Gemini API key in Settings first.");
  }
  return { "x-gemini-api-key": apiKey };
};

export interface CreateDeckPayload {
  url?: string;
  prompt?: string;
  file?: File | null;
  questionType?: "Mixed" | "Multiple choice" | "True / False";
  difficulty?: "Easy" | "Medium" | "Hard" | "Mixed";
  numberOfQuestions?: "5" | "10" | "15" | "20";
}

const buildCreateDeckFormData = (data: CreateDeckPayload) => {
  const formData = new FormData();

  if (data.url) {
    formData.append("url", data.url);
  }
  if (data.prompt) {
    formData.append("prompt", data.prompt);
  }
  if (data.file) {
    formData.append("file", data.file);
  }
  if (data.difficulty) {
    formData.append("difficulty", data.difficulty);
  }
  if (data.questionType) {
    formData.append("questionType", data.questionType);
  }
  if (data.numberOfQuestions) {
    formData.append("numberOfQuestions", data.numberOfQuestions);
  }

  return formData;
};

export const getAllUserDecks = async (profileId: string, limit?: number) => {
  try {
    const res = await apiFetch(
      `/decks/profile/${profileId}${limit ? `?limit=${limit}` : ""}`,
    );

    return res;
  } catch (err: any) {
    throw new Error(err.message);
  }
};

export const getAllDecks = async (limit?: number) => {
  try {
    const res = await apiFetch(`/decks${limit ? `?limit=${limit}` : ""}`);

    return res;
  } catch (err: any) {
    throw new Error(err.message);
  }
};

export const getOneDeck = async (deckId: string) => {
  try {
    const res = await apiFetch(`/decks/${deckId}`);

    return res;
  } catch (err: any) {
    throw new Error(err.message);
  }
};

export const getDeckHistory = async (deckId: string, limit?: number) => {
  try {
    const res = await apiFetch(
      `/decks/${deckId}/history${limit ? `?limit=${limit}` : ""}`,
    );

    return res;
  } catch (err: any) {
    throw new Error(err.message);
  }
};

export const getCardsFromDeck = async (deskId: string) => {
  try {
    const res = await apiFetch(`/decks/${deskId}/cards`);

    return res;
  } catch (err: any) {
    throw new Error(err.message);
  }
};

export const generateMoreCards = async (deckId: string) => {
  try {
    const res = await apiFetch(`/decks/${deckId}/more`, {
      method: "POST",
      headers: getGeminiKeyHeader(),
    });
    return res;
  } catch (err: any) {
    throw new Error(err.message);
  }
};

export const createDeck = async (data: CreateDeckPayload) => {
  try {
    const res = await apiFetch("/decks", {
      method: "POST",
      headers: getGeminiKeyHeader(),
      body: buildCreateDeckFormData(data),
    });

    return res;
  } catch (err: any) {
    throw new Error(err.message);
  }
};

export const generateGuestDeck = async (data: CreateDeckPayload) => {
  try {
    const res = await apiFetch("/decks/generate", {
      method: "POST",
      headers: getGeminiKeyHeader(),
      body: buildCreateDeckFormData(data),
      skipAuthRefresh: true,
    });

    return res;
  } catch (err: any) {
    throw new Error(err.message);
  }
};

export const updateDeck = async (deckId: string, data: any) => {
  try {
    const res = await apiFetch(`/decks/${deckId}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
    return res;
  } catch (err: any) {
    throw new Error(err.message);
  }
};

export const deleteDeck = async (deckId: string) => {
  try {
    const res = await apiFetch(`/decks/${deckId}`, { method: "DELETE" });
    return res;
  } catch (err: any) {
    throw new Error(err.message);
  }
};
