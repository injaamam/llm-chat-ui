# MVP roadmap: LLM chat UI

**Goal:** a small React chat page that talks to Qwen3 on my laptop.

```text
React page  →  Ollama API (127.0.0.1:11434/api/chat)  →  Qwen3
            ←  reply comes back piece by piece         ←
```

## Commands

Start Ollama (keep this terminal open):

```bash
ollama serve
```

Send one message (in another terminal):

```bash
curl http://127.0.0.1:11434/api/chat -d '{
  "model": "qwen3:4b",
  "stream": false,
  "messages": [
    { "role": "system", "content": "Answer in one short sentence." },
    { "role": "user", "content": "What is React?" }
  ]
}'
```

## Steps

1.  **Send one message with `curl`:** see what a request and reply look like, before any React.
2.  **Create a React + Vite app** with an input box and a Send button: set up the project.
3.  **Send the message with `fetch`** and show the full reply: call the model from code.
4.  **Stream the reply**, so words appear as they are generated: replies take about a minute.
5.  **Send the whole chat history** with every message: the model remembers nothing by itself.
6.  **Polish:** "Thinking..." state, Stop button, error if Ollama is off. Make it ready for real users.

## What the terms mean

- `system`: Developer's instructions to the model. Apps mostly use it to set the role, tone, rules and useful facts.
- `user`: what I type
- `assistant`: what the model replied
- `"stream": false`: wait and get the full reply at once
- `message.content`: the answer
- `message.thinking`: the model's hidden thinking
