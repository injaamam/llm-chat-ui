# LLM Chat UI

A chat interface for large language models (LLMs), built with React.

**Features:**

- Streams replies as the model writes them, with a Stop button
- Shows the model's thinking
- Formats replies (lists, tables, code), with copy buttons
- New chat button and a list of recent chats

**Note:** there is no database yet. Chats stay only in the open page, so refreshing or closing it clears them.

## Architecture

```text
React page  →  Ollama API (127.0.0.1:11434/api/chat)  →  Qwen3
            ←  reply comes back piece by piece         ←
```

- **React page:** shows the chat and sends the whole conversation with every message.
- **Ollama:** runs the model on your computer and passes messages to it.
- **Qwen3:** the model that writes the reply.

To use another LLM API, change `src/config.js` and `src/api/chat.js`. The rest of the UI stays almost the same.

## Run it

You need [Node.js](https://nodejs.org) and [Ollama](https://ollama.com/download).

**1. Start Ollama** :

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

## Folder structure

```text
llm-chat-ui/
├── index.html                 the HTML page that loads the app
├── public/
│   └── logo-pulsar.svg        logo used in the app and browser tab
└── src/
    ├── main.jsx               starts the app
    ├── App.jsx                main page, holds the chats
    ├── App.css                colors and styling
    ├── config.js              model name and API address
    ├── api/
    │   └── chat.js            sends messages to the model's API and reads the reply
    └── components/
        ├── Sidebar.jsx        New chat button and recent chats
        ├── Message.jsx        one message, with the model's thoughts
        ├── Composer.jsx       message box with Send and Stop
        ├── CodeBlock.jsx      code in a reply, with a copy button
        ├── CopyButton.jsx     copies a reply or code
        └── ThinkingLogo.jsx   animated logo while the model thinks
```

## Screenshot

<p align="center">
  <img src="screenshot.png" alt="LLM Chat UI" width="1000">
</p>
