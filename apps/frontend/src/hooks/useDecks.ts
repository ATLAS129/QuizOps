import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createDeck,
  deleteDeck,
  generateGuestDeck,
  generateMoreCards,
  getAllDecks,
  getAllUserDecks,
  getCardsFromDeck,
  getDeckHistory,
  getOneDeck,
  updateDeck,
} from "../api/decks";

export function useGetAllUserDecks(profileId: string, limit?: number) {
  return useQuery({
    queryKey: ["myDecks", limit],
    queryFn: () => getAllUserDecks(profileId, limit),
    retry: false,
  });
}

export function useGetAllDecks(limit?: number) {
  return useQuery({
    queryKey: ["decks", limit],
    queryFn: () => getAllDecks(limit),
    refetchInterval: 30000,
    retry: false,
  });
}

export function useGetOneDeck(deckId: string) {
  return useQuery({
    queryKey: ["deck", deckId],
    queryFn: () => getOneDeck(deckId),
    enabled: Boolean(deckId),
    retry: false,
  });
}

export function useGetDeckHistory(deckId: string) {
  return useQuery({
    queryKey: ["deck-history", deckId],
    queryFn: () => getDeckHistory(deckId),
    enabled: Boolean(deckId),
    retry: false,
  });
}

export function useGetCardsFromDeck(deckId: string) {
  return useQuery({
    queryKey: ["cards", deckId],
    queryFn: () => getCardsFromDeck(deckId),
    enabled: Boolean(deckId),
  });
}

export function useCreateDeck() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createDeck,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["decks"] });
      queryClient.invalidateQueries({ queryKey: ["myDecks"] });
    },
  });
}

export function useGenerateGuestDeck() {
  return useMutation({
    mutationFn: generateGuestDeck,
  });
}

export function useGenerateMoreCards() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: generateMoreCards,
    onSuccess: (_, deckId) => {
      queryClient.invalidateQueries({ queryKey: ["deck", deckId] });
      queryClient.invalidateQueries({ queryKey: ["cards", deckId] });
      queryClient.invalidateQueries({ queryKey: ["decks"] });
    },
  });
}

export function useUpdateDeck() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ deckId, data }: { deckId: string; data: any }) =>
      updateDeck(deckId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["decks"] });
    },
  });
}

export function useDeleteOneDeck() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteDeck,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["decks"] });
    },
  });
}
