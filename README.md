# LLM Chat UI

SpaceAI: a simple React chat interface for large language models running on [Ollama](https://ollama.com).

<img src="screenshot.png" alt="LLM Chat UI" width="800">

**Status:** the chat is ready to use. It streams replies, shows the model's thinking, and has a New chat button, a list of recent chats, a Stop button, error messages, and light and dark themes. Chats are not saved, so refreshing the page clears them.

## Run it

You need [Node.js](https://nodejs.org) and [Ollama](https://ollama.com/download).

**1. Start Ollama** (skip this if it is already running):

```bash
ollama serve
```

**2. Download the model** in another terminal (about 2.5 GB, only once):

```bash
ollama pull qwen3:4b
```

**3. Set the model name** in `src/config.js`:

```js
export const MODEL = "qwen3:4b";
```

You can use any other chat model you have in Ollama.

**4. Start the app:**

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Architecture

```text
React page  →  Ollama API (127.0.0.1:11434/api/chat)  →  Qwen3
            ←  reply comes back piece by piece         ←
```

- **React page:** shows the chat and sends the whole conversation with every message.
- **Ollama:** runs the model on your computer and passes messages to it.
- **Qwen3:** the model that writes the reply.
