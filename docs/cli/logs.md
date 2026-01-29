---
summary: "CLI reference for `leonagent logs` (tail gateway logs via RPC)"
read_when:
  - You need to tail Gateway logs remotely (without SSH)
  - You want JSON log lines for tooling
---

# `leonagent logs`

Tail Gateway file logs over RPC (works in remote mode).

Related:
- Logging overview: [Logging](/logging)

## Examples

```bash
leonagent logs
leonagent logs --follow
leonagent logs --json
leonagent logs --limit 500
```

