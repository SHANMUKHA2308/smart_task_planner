# Goal → Plan Generator

Full-stack sample app that converts a natural-language goal into an actionable plan using the Groq API.

Structure

- backend: Express server that calls Groq
- frontend: Vite + React UI

Run

1. Backend:

```bash
cd backend
npm install
cp .env.example .env
# set GROQ_API_KEY in .env
npm run dev
```

2. Frontend:

```bash
cd frontend
npm install
npm run dev
```
