import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { votingAPI } from "../services/api";
import type { VotingCardWithVotes } from "../types";
import VoteStats from "../components/VoteStats";

const VotingCardDetail: React.FC = () => {
  const [card, setCard] = useState<VotingCardWithVotes | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCard = async () => {
      try {
        const response = await votingAPI.getCard(Number(id));
        setCard(response.data);
      } catch (err) {
        if (err instanceof Error) {
          console.error("Failed to load card");
        } else {
          console.error("Failed to load card");
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchCard();
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  if (!card) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="text-lg text-gray-600">Card not found</div>
      </div>
    );
  }

  const agreeCount = card.votes.filter((v) => v.vote_type === "agree").length;
  const neutralCount = card.votes.filter(
    (v) => v.vote_type === "neutral"
  ).length;
  const disagreeCount = card.votes.filter(
    (v) => v.vote_type === "disagree"
  ).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <button
            onClick={() => navigate("/dashboard")}
            className="text-blue-600 hover:text-blue-700 mb-4 flex items-center gap-2"
          >
            ← Back to Dashboard
          </button>
          <span className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-md uppercase tracking-wide mb-3">
            {card.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-900">{card.title}</h1>
          <p className="text-gray-600 mt-2">{card.description}</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Vote Statistics */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Vote Statistics</h2>
          <VoteStats
            agreeCount={agreeCount}
            neutralCount={neutralCount}
            disagreeCount={disagreeCount}
            totalVotes={card.votes.length}
          />
        </div>

        {/* Comments Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold mb-4">
            All Votes & Comments ({card.votes.length})
          </h2>

          {card.votes.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No votes yet</p>
          ) : (
            <div className="space-y-4">
              {card.votes.map((vote) => (
                <div
                  key={vote.id}
                  className="border-b border-gray-200 pb-4 last:border-0"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">
                        {vote.vote_type === "agree" && "👍"}
                        {vote.vote_type === "neutral" && "😐"}
                        {vote.vote_type === "disagree" && "👎"}
                      </span>
                      <span className="font-medium text-gray-900">
                        {vote.user_email}
                      </span>
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          vote.vote_type === "agree"
                            ? "bg-green-100 text-green-800"
                            : vote.vote_type === "neutral"
                            ? "bg-gray-100 text-gray-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {vote.vote_type.toUpperCase()}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">
                      {new Date(vote.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  {vote.comment && (
                    <p className="text-gray-700 ml-10 mt-1">{vote.comment}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default VotingCardDetail;
