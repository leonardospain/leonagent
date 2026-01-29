---
summary: "CLI reference for `leonagent reset` (reset local state/config)"
read_when:
  - You want to wipe local state while keeping the CLI installed
  - You want a dry-run of what would be removed
---

# `leonagent reset`

Reset local config/state (keeps the CLI installed).

```bash
leonagent reset
leonagent reset --dry-run
leonagent reset --scope config+creds+sessions --yes --non-interactive
```

