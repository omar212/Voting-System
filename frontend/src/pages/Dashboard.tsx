import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { votingAPI } from "../services/api";
import type { VotingCard, VoteSubmission } from "../types";
import VotingCardItem from "../components/VotingCardItem";

const Dashboard: React.FC = () => {
  const [cards, setCards] = useState<VotingCard[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchCards();
  }, []);

  const fetchCards = async () => {
    try {
      const response = await votingAPI.getCards();
      setCards(response.data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Failed to load voting cards");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleVote = async (cardId: number, voteData: VoteSubmission) => {
    try {
      await votingAPI.submitVote(cardId, voteData);
      alert("Vote submitted successfully!");
      fetchCards(); // Refresh cards to show updated counts
    } catch (err) {
      if (err instanceof Error) {
        alert(err.message);
      } else {
        alert("Failed to submit vote");
      }
      throw err; // Re-throw to let VoteForm handle the error state
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Voting Dashboard
              </h1>
              <div className="flex items-center gap-2 mt-2">
                <p className="text-sm text-gray-600">Welcome, {user?.email}</p>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    isAdmin
                      ? "bg-blue-100 text-blue-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {user?.role?.toUpperCase()}
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              {isAdmin && (
                <button
                  onClick={() => navigate("/create")}
                  className="px-6 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors duration-200 shadow-sm"
                >
                  + Create New Card
                </button>
              )}
              <button
                onClick={handleLogout}
                className="px-6 py-2.5 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors duration-200 shadow-sm"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {cards.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-xl text-gray-600 mb-4">
              No voting cards available yet.
            </h3>
            {isAdmin && (
              <button
                onClick={() => navigate("/create")}
                className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
              >
                Create Your First Card
              </button>
            )}
          </div>
        ) : (
          <div className="grid gap-6">
            {cards.map((card) => (
              <VotingCardItem key={card.id} card={card} onVote={handleVote} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
