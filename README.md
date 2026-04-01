# Prompt Studio

A lightweight AI-integrated web app built with Next.js and TypeScript.

## Features

- Prompt input with submit button
- Dynamic AI response rendering
- Loading and error states
- Chat history saved in localStorage
- Clear input button
- Clear all history button
- Server-side API route for AI requests

## Tech Stack

- Next.js (App Router)
- TypeScript
- CSS
- OpenAI Responses API

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Add environment variables

Create a `.env.local` file in the project root:

```bash
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-4.1-mini
```

### 3. Run the development server

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build for production

```bash
npm run build
npm start
```

## Project Structure

```bash
app/
  api/generate/route.ts
  globals.css
  layout.tsx
  page.tsx
components/
  Composer.tsx
  HistoryPanel.tsx
  ResponsePanel.tsx
lib/
  storage.ts
  types.ts
```

## Notes

- Prompt history is stored in the browser using localStorage.
- If the API key is missing, the server route returns a clear error.
- The response panel and history layout are designed for a clean assessment submission.
