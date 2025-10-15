// Load environment variables as early as possible
import "dotenv/config";
import express from "express";
import cors from "cors";
import planRouter from "./routes/plan.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", planRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Plan generator backend listening on port ${PORT}`);
});
