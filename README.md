# AI Chat UI

A responsive React + Vite chat interface: sidebar with chat history, message
bubbles, typing indicator, and a message composer. Frontend only — no backend,
no real AI. Bot replies are randomly picked from a fixed list after a short
delay, just to simulate the experience.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL it prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
```

Output goes to the `dist/` folder — upload that anywhere static (Vercel,
Netlify, GitHub Pages, etc.).

## Project structure

```
src/
  App.jsx                    top-level state: messages, typing, sidebar toggle
  index.css                  all styling (design tokens at the top)
  components/
    Sidebar.jsx               new-chat button + chat history list
    ChatWindow.jsx            header + scrolling message list + composer
    MessageBubble.jsx         a single chat bubble (user or bot)
    TypingIndicator.jsx       the "..." animation
    Composer.jsx              text input + send button
```

## Wiring up a real AI backend

Right now `handleSend` in `App.jsx` just waits ~1 second and shows a random
reply. To connect a real AI:

1. Replace the `setTimeout` block in `handleSend` with a `fetch` call to your
   backend or AI provider's API.
2. Use the real response text instead of a random line from `REPLIES`.
3. Keep `setIsTyping(true)` until the response arrives, then set it back to
   `false` — that's what drives the typing-dots animation.

## Customizing the look

All colors, spacing, and fonts are CSS variables at the top of
`src/index.css` (`--bg`, `--accent`, etc.) — change those to reskin the whole
app without touching component code.
