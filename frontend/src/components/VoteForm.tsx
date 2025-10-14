import React, { useState } from "react";
import type { VoteSubmission } from "../types";

interface VoteFormProps {
  onSubmit: (voteData: VoteSubmission) => Promise<void>;
  onCancel: () => void;
}

const VoteForm: React.FC<VoteFormProps> = ({ onSubmit, onCancel }) => {
  const [voteType, setVoteType] = useState<"agree" | "neutral" | "disagree">(
    "neutral"
  );
  const [comment, setComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await onSubmit({
        vote_type: voteType,
        comment: comment.trim() || undefined,
      });
      setComment("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6">
      <h4 className="text-lg font-semibold text-gray-900 mb-4">
        Cast Your Vote
      </h4>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Your Vote:
        </label>
        <select
          value={voteType}
          onChange={(e) =>
            setVoteType(e.target.value as "agree" | "neutral" | "disagree")
          }
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="agree">👍 Agree</option>
          <option value="neutral">😐 Neutral</option>
          <option value="disagree">👎 Disagree</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Comment (optional):
        </label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          placeholder="Share your thoughts..."
        />
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting}
          className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:bg-blue-300"
        >
          {isSubmitting ? "Submitting..." : "Submit Vote"}
        </button>
        <button
          onClick={onCancel}
          disabled={isSubmitting}
          className="flex-1 px-6 py-3 bg-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-400 transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default VoteForm;
