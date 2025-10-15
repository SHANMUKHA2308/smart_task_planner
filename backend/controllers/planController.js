import { createPlanFromGoal } from "../services/groqService.js";

const plans = []; // in-memory store for generated plans (replaceable with DB)

export async function generatePlan(req, res) {
  const { goal } = req.body || {};
  if (!goal || typeof goal !== "string") {
    return res.status(400).json({ error: "Missing or invalid 'goal' in body" });
  }

  try {
    const plan = await createPlanFromGoal(goal);
    plans.push({ id: plans.length + 1, goal, plan, createdAt: new Date() });
    return res.json(plan);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Failed to generate plan" });
  }
}
