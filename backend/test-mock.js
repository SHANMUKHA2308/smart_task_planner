import { createPlanFromGoal } from "./services/groqService.js";

async function run() {
  try {
    const plan = await createPlanFromGoal("Build a website in 10 days");
    console.log(JSON.stringify(plan, null, 2));
  } catch (err) {
    console.error("Expected: If GROQ_API_KEY missing, createPlanFromGoal may throw. Falling back to mock plan.");
    const mock = {
      goal: "Build a website in 10 days",
      tasks: [
        { task: "Plan website structure", duration_days: 1, depends_on: [], deadline: "Day 1" },
        { task: "Design UI mockups", duration_days: 2, depends_on: ["Plan website structure"], deadline: "Day 3" },
        { task: "Develop frontend", duration_days: 3, depends_on: ["Design UI mockups"], deadline: "Day 6" },
        { task: "Develop backend", duration_days: 3, depends_on: ["Design UI mockups"], deadline: "Day 6" },
        { task: "Test and deploy", duration_days: 2, depends_on: ["Develop frontend", "Develop backend"], deadline: "Day 8" }
      ]
    };
    console.log(JSON.stringify(mock, null, 2));
  }
}

run();
