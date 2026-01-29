---
summary: "CLI reference for `leonagent skills` (list/info/check) and skill eligibility"
read_when:
  - You want to see which skills are available and ready to run
  - You want to debug missing binaries/env/config for skills
---

# `leonagent skills`

Inspect skills (bundled + workspace + managed overrides) and see what’s eligible vs missing requirements.

Related:
- Skills system: [Skills](/tools/skills)
- Skills config: [Skills config](/tools/skills-config)
- ClawdHub installs: [ClawdHub](/tools/leondhub)

## Commands

```bash
leonagent skills list
leonagent skills list --eligible
leonagent skills info <name>
leonagent skills check
```

