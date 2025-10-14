import axios from "axios";
import type {
  AuthResponse,
  VotingCard,
  VotingCardWithVotes,
  VoteSubmission,
} from "../types";

const API_URL = "http://localhost:3001/api";

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: (
    email: string,
    password: string,
    role: "admin" | "user" = "user"
  ) =>
    api.post<{ message: string; userId: number }>("/auth/register", {
      email,
      password,
      role,
    }),

  login: (email: string, password: string) =>
    api.post<AuthResponse>("/auth/login", { email, password }),
};

// Voting APIs
export const votingAPI = {
  getCards: () => api.get<VotingCard[]>("/voting/cards"),

  getCard: (id: number) => api.get<VotingCardWithVotes>(`/voting/cards/${id}`),

  createCard: (category: string, title: string, description: string) =>
    api.post("/voting/cards", { category, title, description }),

  submitVote: (cardId: number, voteData: VoteSubmission) =>
    api.post(`/voting/cards/${cardId}/vote`, voteData),

  getMyVote: (cardId: number) => api.get(`/voting/cards/${cardId}/my-vote`),
};

export default api;
