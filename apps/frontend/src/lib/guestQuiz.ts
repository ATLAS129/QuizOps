export interface GuestQuizCard {
  id: string;
  question: string;
  answer: string;
  options: string[];
  explanation?: string;
}

export interface GuestQuiz {
  title: string;
  cards: GuestQuizCard[];
  createdAt: string;
}

const STORAGE_KEY = "guest_quiz";

export const saveGuestQuiz = (quiz: {
  title: string;
  cards: Array<{
    question: string;
    answer: string;
    options?: string[];
    explanation?: string;
  }>;
}): GuestQuiz => {
  const guestQuiz: GuestQuiz = {
    title: quiz.title,
    createdAt: new Date().toISOString(),
    cards: quiz.cards.map((card, index) => ({
      id: `guest-card-${index}`,
      question: card.question,
      answer: card.answer,
      options: card.options ?? [],
      explanation: card.explanation,
    })),
  };

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(guestQuiz));
  return guestQuiz;
};

export const getGuestQuiz = (): GuestQuiz | null => {
  if (typeof window === "undefined") return null;

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as GuestQuiz;
    if (!parsed || !Array.isArray(parsed.cards)) return null;
    return parsed;
  } catch {
    return null;
  }
};

export const clearGuestQuiz = (): void => {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
};
