import React, { useState } from "react";

export default function GoalInput({ onGenerate, loading }) {
  const [goal, setGoal] = useState("");

  return (
    <div className="bg-white p-4 rounded shadow">
      <label className="block text-sm font-medium text-gray-700">Enter your goal</label>
      <textarea
        rows={2}
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
        className="mt-2 w-full border rounded p-2"
        placeholder="e.g., Launch a product in 2 weeks"
      />
      <div className="mt-3 flex items-center gap-2">
        <button
          onClick={() => onGenerate(goal)}
          disabled={loading || !goal.trim()}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
        >
          {loading ? "Generating..." : "Generate Plan"}
        </button>
        <button
          onClick={() => { setGoal(""); }}
          className="px-3 py-2 border rounded"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
