## How previous messages go into a new message

App sends the whole conversation again every time. The model remembers nothing between requests.

First request:

"messages": [
{ "role": "system", "content": "Answer in short." },
{ "role": "user", "content": "My name is Inja." }
]

The model replies "Nice to meet you, Inja!" App adds that reply to the list, then adds the new question:

"messages": [
{ "role": "system", "content": "Answer in short." },
{ "role": "user", "content": "My name is Inja." },
{ "role": "assistant", "content": "Nice to meet you, Inja!" },
{ "role": "user", "content": "What is my name?" }
]
