# Plan Generator Backend

Express backend that calls the Groq API to convert a natural language goal into a structured plan.

Setup

1. Copy `.env.example` to `.env` and set `GROQ_API_KEY`.
2. Install dependencies: `npm install`.
3. Run: `npm run dev` (starts on port 4000 by default).

API

POST /api/generate-plan
Body: { "goal": "Build a website in 10 days" }
Response: JSON plan as returned by Groq (see project spec).

If you don't have a GROQ API key for testing, you can set `GROQ_API_KEY` to an empty string and the service will attempt to call the SDK which will likely fail — instead use the included quick test by running `node test-mock.js` to get a sample response.

