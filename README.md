# ArtMatch 🎨

A browser-based AI image generator powered by **Google Gemini**. Describe a famous painting without naming it or the artist — then watch Gemini bring your description to life!

## How It Works

1. Type a description into the text area (e.g. *"A woman with long brown hair standing in front of a green landscape…"*)
2. Click **Create**
3. Gemini generates a matching image in seconds

## Tech Stack

- [Google Gemini API](https://ai.google.dev/) (`gemini-3.1-flash-image-preview`) — native image generation
- [Vite](https://vitejs.dev/) — frontend build tool & dev server (with API proxy)
- Vanilla HTML / CSS / JS

## Getting Started

### Prerequisites

- Node.js ≥ 18
- A [Google Gemini API key](https://aistudio.google.com/apikey) with a **billing-enabled** project (image generation requires billing)

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file in the project root:

```
VITE_GEMINI_API_KEY="your_api_key_here"
```

> ⚠️ Never commit your `.env` file. It is listed in `.gitignore`.

### Running Locally

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Notes on Image Generation Quota

The `gemini-3.1-flash-image-preview` model requires a billing-enabled Google Cloud project. The free tier quota for image generation is `0`. Enable billing at [console.cloud.google.com/billing](https://console.cloud.google.com/billing).
