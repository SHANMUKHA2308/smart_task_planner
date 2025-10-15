import React, { useState } from "react";
import GoalInput from "./components/GoalInput";
import TaskList from "./components/TaskList";

export default function App() {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function generate(goal) {
    setLoading(true);
    setError(null);
    setPlan(null);
    try {
      const res = await fetch("http://localhost:4000/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ goal })
      });
      if (!res.ok) throw new Error((await res.json()).error || res.statusText);
      const data = await res.json();
      setPlan(data);
    } catch (err) {
      setError(String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Goal → Action Plan</h1>
      <GoalInput onGenerate={generate} loading={loading} />
      {error && <div className="mt-4 text-red-600">{error}</div>}
      {plan && <TaskList plan={plan} />}
    </div>
  );
}
