import React from "react";

function GanttLite({ tasks }) {
  // compute total days
  const total = tasks.reduce((s, t) => s + (t.duration_days || 0), 0) || 1;

  return (
    <div className="mt-4">
      <div className="space-y-2">
        {tasks.map((t, idx) => {
          const w = Math.max(4, ((t.duration_days || 1) / total) * 100);
          return (
            <div key={idx} className="flex items-center gap-3">
              <div className="w-40 text-sm">{t.task}</div>
              <div className="flex-1 bg-gray-100 h-6 rounded">
                <div className="h-6 bg-blue-500 rounded" style={{ width: `${w}%` }} />
              </div>
              <div className="w-24 text-sm text-right">{t.deadline}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function TaskList({ plan }) {
  const tasks = plan.tasks || [];

  return (
    <div className="mt-6 bg-white p-4 rounded shadow">
      <h2 className="text-lg font-medium">Plan: {plan.goal}</h2>
      <div className="mt-3 overflow-x-auto">
        <table className="min-w-full table-auto">
          <thead>
            <tr className="text-left text-sm text-gray-600">
              <th className="px-2 py-1">Task</th>
              <th className="px-2 py-1">Duration (days)</th>
              <th className="px-2 py-1">Depends on</th>
              <th className="px-2 py-1">Deadline</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t, i) => (
              <tr key={i} className="border-t">
                <td className="px-2 py-2">{t.task}</td>
                <td className="px-2 py-2">{t.duration_days}</td>
                <td className="px-2 py-2">{(t.depends_on || []).join(", ")}</td>
                <td className="px-2 py-2">{t.deadline}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <GanttLite tasks={tasks} />

      <div className="mt-4 flex gap-2">
        <button
          onClick={() => {
            navigator.clipboard?.writeText(JSON.stringify(plan, null, 2));
            alert("Plan JSON copied to clipboard");
          }}
          className="px-3 py-2 bg-green-600 text-white rounded"
        >
          Copy JSON
        </button>
        <a
          href={`data:application/json;charset=utf-8,${encodeURIComponent(JSON.stringify(plan, null, 2))}`}
          download="plan.json"
          className="px-3 py-2 border rounded"
        >
          Download JSON
        </a>
      </div>
    </div>
  );
}
