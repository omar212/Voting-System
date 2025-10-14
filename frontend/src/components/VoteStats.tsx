import React from "react";

interface VoteStatsProps {
  agreeCount: number;
  neutralCount: number;
  disagreeCount: number;
  totalVotes: number;
}

const VoteStats: React.FC<VoteStatsProps> = ({
  agreeCount,
  neutralCount,
  disagreeCount,
  totalVotes,
}) => {
  return (
    <div className="bg-gray-50 rounded-lg p-5 mb-6">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="text-center">
          <div className="text-3xl mb-2">👍</div>
          <div className="text-2xl font-bold text-green-600">{agreeCount}</div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">
            Agree
          </div>
        </div>
        <div className="text-center">
          <div className="text-3xl mb-2">😐</div>
          <div className="text-2xl font-bold text-gray-600">{neutralCount}</div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">
            Neutral
          </div>
        </div>
        <div className="text-center">
          <div className="text-3xl mb-2">👎</div>
          <div className="text-2xl font-bold text-red-600">{disagreeCount}</div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">
            Disagree
          </div>
        </div>
        <div className="text-center">
          <div className="text-3xl mb-2">📊</div>
          <div className="text-2xl font-bold text-blue-600">{totalVotes}</div>
          <div className="text-xs text-gray-500 uppercase tracking-wide">
            Total
          </div>
        </div>
      </div>
    </div>
  );
};

export default VoteStats;
