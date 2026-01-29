---
summary: "CLI reference for `leonagent cron` (schedule and run background jobs)"
read_when:
  - You want scheduled jobs and wakeups
  - You’re debugging cron execution and logs
---

# `leonagent cron`

Manage cron jobs for the Gateway scheduler.

Related:
- Cron jobs: [Cron jobs](/automation/cron-jobs)

Tip: run `leonagent cron --help` for the full command surface.

## Common edits

Update delivery settings without changing the message:

```bash
leonagent cron edit <job-id> --deliver --channel telegram --to "123456789"
```

Disable delivery for an isolated job:

```bash
leonagent cron edit <job-id> --no-deliver
```
