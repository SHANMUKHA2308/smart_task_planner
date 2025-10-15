const apiKey = process.env.GROQ_API_KEY;
if (!apiKey) {
  console.warn("GROQ_API_KEY not found in environment. Set GROQ_API_KEY in .env for real requests.");
}

let groq = null;
async function ensureGroq() {
  if (groq) return groq;
  try {
    const Groq = (await import("groq-sdk")).default;
    const key = process.env.GROQ_API_KEY;
    groq = new Groq({ apiKey: key || "" });
    return groq;
  } catch (err) {
    console.warn("groq-sdk not installed or failed to import; will use mock responses.");
    groq = null;
    return null;
  }
}

function buildPrompt(goal) {
  return `You are an expert project planner that outputs JSON only.\n\nBreak down the following goal into actionable, step-by-step tasks with estimated durations (in days), dependencies (list of task names), and deadlines (relative day like 'Day 5'). Output strictly valid JSON with the following schema:\n{\n  "goal": "<the goal>",\n  "tasks": [\n    { "task": "Task name", "duration_days": <int>, "depends_on": ["Task name"], "deadline": "Day X" }\n  ]\n}\n\nGoal: ${goal}`;
}

export async function createPlanFromGoal(goal) {
  const prompt = buildPrompt(goal);

  const sdk = await ensureGroq();
  const key = process.env.GROQ_API_KEY;
  if (!sdk || !key) {
    // Return a simple mock plan when Groq isn't available so frontend can be tested
    return {
      goal,
      tasks: [
        { task: "Plan website structure", duration_days: 1, depends_on: [], deadline: "Day 1" },
        { task: "Design UI mockups", duration_days: 2, depends_on: ["Plan website structure"], deadline: "Day 3" },
        { task: "Develop frontend", duration_days: 3, depends_on: ["Design UI mockups"], deadline: "Day 6" },
        { task: "Develop backend", duration_days: 3, depends_on: ["Design UI mockups"], deadline: "Day 6" },
        { task: "Test and deploy", duration_days: 2, depends_on: ["Develop frontend", "Develop backend"], deadline: "Day 8" }
      ]
    };
  }

  // Call Groq chat completions
  const resp = await sdk.chat.completions.create({
    model: "llama3-70b-8192",
    messages: [
      { role: "system", content: "You are an expert project planner that outputs JSON only." },
      { role: "user", content: prompt }
    ],
    max_tokens: 1500
  });

  // The SDK response shape may vary; try to extract content
  let text = "";
  try {
    if (resp && resp.choices && resp.choices[0] && resp.choices[0].message) {
      text = resp.choices[0].message.content;
    } else if (resp && resp.output) {
      text = JSON.stringify(resp.output);
    } else {
      text = String(resp);
    }
  } catch (e) {
    text = String(resp);
  }

  // Try to parse JSON from text (strip markdown fences if present)
  const cleaned = text.replace(/```json|```/g, "").trim();
  try {
    const parsed = JSON.parse(cleaned);
    return parsed;
  } catch (err) {
    // If Groq didn't return strict JSON, attempt to extract JSON substring
    const firstBrace = cleaned.indexOf("{");
    const lastBrace = cleaned.lastIndexOf("}");
    if (firstBrace !== -1 && lastBrace !== -1) {
      const sub = cleaned.slice(firstBrace, lastBrace + 1);
      try {
        return JSON.parse(sub);
      } catch (err2) {
        throw new Error("Failed to parse JSON from Groq response: " + err2.message + "\nResponse: " + cleaned);
      }
    }
    throw new Error("Unexpected Groq response: " + cleaned);
  }
}
