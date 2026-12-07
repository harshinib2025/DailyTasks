# Nexa AI

A polished, responsive AI chat application for exploring ideas, writing code, and getting clear answers. Nexa AI uses a React/Vite client and an Express API that securely connects to Google's Gemini API.

## Features

- Dark-first interface with a persistent dark/light theme toggle.
- Multiple local conversations with history selection and deletion.
- Gemini-powered chat through a backend proxy; the browser never receives the API key.
- Markdown, GitHub-flavored Markdown tables/lists, and syntax-highlighted code.
- Copy responses, suggested prompts, timestamps, loading feedback, and recoverable errors.
- Responsive sidebar and chat layout for mobile, tablet, and desktop.
- Input validation, request-size limits, and per-client rate limiting.

## Technology

- **Client:** React 18, Vite, Tailwind CSS, shadcn/ui-style reusable primitives, Lucide React, React Context API, React Markdown.
- **Server:** Node.js, Express, `@google/genai`, CORS, dotenv, express-rate-limit.

## Folder structure

```text
.
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── .env.example
│   └── server.js
├── .gitignore
└── README.md
```

## Requirements

- Node.js 20 or newer and npm.
- A Google Gemini API key. The server uses the official Google Gen AI SDK and defaults to `gemini-4-neon`.

## Installation and configuration

Install dependencies in each application directory:

```bash
cd server
npm install
cd ../client
npm install
```

Edit `server/.env` and add your own API key (or create it from `server/.env.example` if needed):

```env
GEMINI_API_KEY=your_api_key_here
GEMINI_MODEL=gemini-4-neon
PORT=5000
CLIENT_URL=http://localhost:5173
```

Optionally create `client/.env` from `client/.env.example` if the API is hosted somewhere other than `http://localhost:5000`:

```env
VITE_API_URL=http://localhost:5000
```

Restart Vite after changing client environment variables. **Never put `GEMINI_API_KEY` in the client environment.**

### Get a Gemini API key

Create a key in [Google AI Studio](https://aistudio.google.com/app/apikey), then put it only in `server/.env`. The `.env` file is excluded from Git.

## Run locally

Start the backend in one terminal:

```bash
cd server
npm run dev
```

Start the frontend in a second terminal:

```bash
cd client
npm run dev
```

Open the Vite URL shown in the frontend terminal (normally `http://localhost:5173`). You can check the server at `http://localhost:5000/api/health`.

## API

### `POST /api/ai/chat`

Request:

```json
{ "message": "Explain React hooks" }
```

Success response:

```json
{ "success": true, "reply": "..." }
```

The endpoint rejects missing, empty, or over-10,000-character messages with HTTP 400. Requests are limited to 20 per IP address per 15-minute window. Gemini/configuration failures return an explicit error response; the API key is never returned.

## Screenshots

Add application screenshots here after capturing the running app.

## GitHub

Initialize and commit locally if this folder is not already a repository:

```bash
git init
git add .
git status
git commit -m "Build Nexa AI chatbot"
```

To publish, create an empty repository on GitHub, then add its URL and push:

```bash
git remote add origin https://github.com/<your-user>/<your-repository>.git
git branch -M main
git push -u origin main
```

Review `git status` and confirm no `.env` file is staged before committing or pushing.
