# AI Chat UI — React Chat Interface

A responsive chat-interface concept built with React and Vite. The UI includes a chat sidebar, conversation history, message bubbles, a message composer, and an animated typing indicator.

**Important:** This is a frontend-only demonstration. It does not connect to an AI model or backend. Assistant replies are selected randomly from a small, predefined list to simulate a conversation.

## Features

- Chat layout with a collapsible sidebar
- New chat action that resets the sample conversation
- Sample recent conversation list
- Separate user and assistant message bubbles
- Message composer with empty-message handling
- Animated assistant typing indicator
- Automatic scroll to the latest message
- Responsive layout for smaller screens

## Tech Stack

- **React 18**
- **JavaScript (ES modules)**
- **CSS** — custom interface styling
- **Vite 5** — development server and build tooling
- **Google Fonts** — Sora and Manrope

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/shivambind594-del/ai-chat-ui.git
```

### 2. Move into the project directory

```bash
cd ai-chat-ui
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL shown in your terminal (Vite commonly uses `http://localhost:5173`).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the app for production |
| `npm run preview` | Preview the production build locally |

The production build is generated in the `dist/` directory.

## Project Structure

```text
ai-chat-ui/
├── index.html
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx
│   │   ├── ChatWindow.jsx
│   │   ├── MessageBubble.jsx
│   │   ├── TypingIndicator.jsx
│   │   └── Composer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
└── README.md
```

## How the Demo Replies Work

The message handler in `src/App.jsx`:

1. Adds the user's message to the conversation.
2. Shows the typing indicator.
3. Waits for a short, randomized delay.
4. Selects a response from the local `REPLIES` array.
5. Adds that response to the conversation and hides the typing indicator.

No message is sent to an external service.

## Connecting a Real AI Backend

To turn this interface into a working AI chat application:

1. Create a backend endpoint that communicates with your chosen AI provider.
2. Replace the simulated `setTimeout` response in `src/App.jsx` with a `fetch()` request to your backend.
3. Display the response returned by the backend.
4. Handle loading states, network errors, and empty responses.
5. Keep API keys on the server; do not expose private keys in frontend code.

## Customization

- Edit the sample messages and local reply list in `src/App.jsx`.
- Update the chat layout and colors in `src/index.css`.
- Modify individual UI elements in `src/components/`.

## Developer

**Shivam Bind**

- GitHub: [@shivambind594-del](https://github.com/shivambind594-del)
- Repository: [ai-chat-ui](https://github.com/shivambind594-del/ai-chat-ui)

---

Built as a frontend development and portfolio project.
