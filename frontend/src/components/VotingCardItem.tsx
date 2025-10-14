import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { VotingCard, VoteSubmission } from "../types";
import VoteStats from "./VoteStats";
import VoteForm from "./VoteForm";

interface VotingCardItemProps {
  card: VotingCard;
  onVote: (cardId: number, voteData: VoteSubmission) => Promise<void>;
}

const VotingCardItem: React.FC<VotingCardItemProps> = ({ card, onVote }) => {
  const [showVoteForm, setShowVoteForm] = useState(false);
  const navigate = useNavigate();

  const handleVoteSubmit = async (voteData: VoteSubmission) => {
    await onVote(card.id, voteData);
    setShowVoteForm(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
      {/* Category Badge */}
      <div className="mb-3">
        <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-md uppercase tracking-wide">
          {card.category}
        </span>
      </div>

      {/* Title and Description */}
      <h3 className="text-2xl font-bold text-gray-900 mb-3">{card.title}</h3>
      <p className="text-gray-600 leading-relaxed mb-6">{card.description}</p>

      {/* Vote Statistics */}
      <VoteStats
        agreeCount={card.agree_count}
        neutralCount={card.neutral_count}
        disagreeCount={card.disagree_count}
        totalVotes={card.total_votes}
      />

      {/* View Comments Button */}
      <button
        onClick={() => navigate(`/card/${card.id}`)}
        className="w-full mb-4 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors"
      >
        View All Comments ({card.total_votes})
      </button>

      {/* Voting Section */}
      {showVoteForm ? (
        <VoteForm
          onSubmit={handleVoteSubmit}
          onCancel={() => setShowVoteForm(false)}
        />
      ) : (
        <button
          onClick={() => setShowVoteForm(true)}
          className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
        >
          Vote on This Topic
        </button>
      )}
    </div>
  );
};

export default VotingCardItem;
