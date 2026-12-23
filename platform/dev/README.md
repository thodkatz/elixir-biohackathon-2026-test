# Local AG-UI chat

Run these commands from `platform/dev` with Docker Compose 2.24.4 or newer.
Open http://127.0.0.1:3200 once Compose reports healthy. Anyone who can reach
that port can use the chat and read its history. Keep it on loopback.

## Test without a key

```bash
docker compose up --build -d --wait
```

This runs the CopilotKit UI and the SPE service with a scripted model and a
simulated terminal. Send `slow` to see streaming or `multi-tool` to see two
tool calls. Replies are scripted even if a provider key is present.

## Chat with a model

Stop the scripted project first if it occupies port 3200. In Bash, with
`OPENAI_API_KEY` exported for your provider, run the following. Choose a model
that supports tools and streaming. For another OpenAI-compatible provider,
set `SPE_BASE_URL` to its API root before starting (default
`https://api.openai.com/v1`). The agent sends the key and conversation there.

```bash
docker compose stop
export SPE_MODEL=gpt-4.1-mini
export SPE_AGENT_API_KEY="$(openssl rand -hex 32)"
export SANDBOX_API_KEY="$(openssl rand -hex 32)"
docker compose -f compose.yml -f compose.live.yml up --build -d --wait
```

The live agent can execute commands in a disposable Open Terminal container
on an internal network. No host workspace or SPE datasets are mounted.
Only the agent receives the provider key. Avoid sharing rendered Compose
output because it includes secrets.

The projects keep separate chat histories in Docker volumes. To stop the
live project in the same shell, run
`docker compose -f compose.yml -f compose.live.yml stop`.
