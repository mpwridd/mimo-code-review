# AI Code Assistant

An AI-powered code review, generation, and explanation tool built with Next.js 14, powered by the **Mimo V2.5 Pro** model.

## Features

- **Code Review** - Analyze code quality, find bugs, and get improvement suggestions
- **Code Generation** - Generate code from natural language descriptions
- **Code Explanation** - Get detailed explanations of how code works
- **Debugging** - Identify and fix bugs in your code
- **Streaming Responses** - Real-time streaming of AI responses
- **Dark Theme** - Beautiful dark theme optimized for code
- **Syntax Highlighting** - Support for multiple programming languages

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS with custom dark theme
- **AI Model:** Mimo V2.5 Pro via OpenAI-compatible API
- **Markdown:** react-markdown with react-syntax-highlighter
- **Language:** TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your API credentials

# Run development server
npm run dev
```

### Environment Variables

Create a `.env.local` file with:

```env
OPENAI_API_KEY=your-api-key
OPENAI_BASE_URL=http://your-api-endpoint/v1
OPENAI_MODEL=your-model-name
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # API endpoint for AI chat
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── page.tsx               # Main page component
└── components/
    ├── CodeEditor.tsx         # Code input editor
    ├── MarkdownRenderer.tsx   # Markdown with syntax highlighting
    └── ModeSelector.tsx       # Mode selection UI
```

## Usage

1. Select a mode (Review, Generate, Explain, or Debug)
2. Paste your code into the editor (or skip for generation mode)
3. Type your question or prompt
4. Click Send or press Enter
5. View the AI's analysis in the chat area

## License

MIT
