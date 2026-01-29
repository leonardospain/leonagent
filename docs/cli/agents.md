---
summary: "CLI reference for `leonagent agents` (list/add/delete/set identity)"
read_when:
  - You want multiple isolated agents (workspaces + routing + auth)
---

# `leonagent agents`

Manage isolated agents (workspaces + auth + routing).

Related:
- Multi-agent routing: [Multi-Agent Routing](/concepts/multi-agent)
- Agent workspace: [Agent workspace](/concepts/agent-workspace)

## Examples

```bash
leonagent agents list
leonagent agents add work --workspace ~/leond-work
leonagent agents set-identity --workspace ~/leond --from-identity
leonagent agents set-identity --agent main --avatar avatars/leond.png
leonagent agents delete work
```

## Identity files

Each agent workspace can include an `IDENTITY.md` at the workspace root:
- Example path: `~/leond/IDENTITY.md`
- `set-identity --from-identity` reads from the workspace root (or an explicit `--identity-file`)

Avatar paths resolve relative to the workspace root.

## Set identity

`set-identity` writes fields into `agents.list[].identity`:
- `name`
- `theme`
- `emoji`
- `avatar` (workspace-relative path, http(s) URL, or data URI)

Load from `IDENTITY.md`:

```bash
leonagent agents set-identity --workspace ~/leond --from-identity
```

Override fields explicitly:

```bash
leonagent agents set-identity --agent main --name "Clawd" --emoji "🦞" --avatar avatars/leond.png
```

Config sample:

```json5
{
  agents: {
    list: [
      {
        id: "main",
        identity: {
          name: "Clawd",
          theme: "space lobster",
          emoji: "🦞",
          avatar: "avatars/leond.png"
        }
      }
    ]
  }
}
```
