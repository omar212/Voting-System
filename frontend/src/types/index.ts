export interface User {
  id: number;
  email: string;
  role: "admin" | "user";
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface VotingCard {
  id: number;
  category: string;
  title: string;
  description: string;
  created_by: number;
  creator_email: string;
  created_at: string;
  agree_count: number;
  neutral_count: number;
  disagree_count: number;
  total_votes: number;
}

export interface Vote {
  id: number;
  voting_card_id: number;
  user_id: number;
  vote_type: "agree" | "neutral" | "disagree";
  comment: string | null;
  created_at: string;
  user_email: string;
}

export interface VotingCardWithVotes extends VotingCard {
  votes: Vote[];
}

export interface VoteSubmission {
  vote_type: "agree" | "neutral" | "disagree";
  comment?: string;
}
