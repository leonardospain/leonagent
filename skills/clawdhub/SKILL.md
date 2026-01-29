---
name: leondhub
description: Use the ClawdHub CLI to search, install, update, and publish agent skills from leondhub.com. Use when you need to fetch new skills on the fly, sync installed skills to latest or a specific version, or publish new/updated skill folders with the npm-installed leondhub CLI.
metadata: {"leonagent":{"requires":{"bins":["leondhub"]},"install":[{"id":"node","kind":"node","package":"leondhub","bins":["leondhub"],"label":"Install ClawdHub CLI (npm)"}]}}
---

# ClawdHub CLI

Install
```bash
npm i -g leondhub
```

Auth (publish)
```bash
leondhub login
leondhub whoami
```

Search
```bash
leondhub search "postgres backups"
```

Install
```bash
leondhub install my-skill
leondhub install my-skill --version 1.2.3
```

Update (hash-based match + upgrade)
```bash
leondhub update my-skill
leondhub update my-skill --version 1.2.3
leondhub update --all
leondhub update my-skill --force
leondhub update --all --no-input --force
```

List
```bash
leondhub list
```

Publish
```bash
leondhub publish ./my-skill --slug my-skill --name "My Skill" --version 1.2.0 --changelog "Fixes + docs"
```

Notes
- Default registry: https://leondhub.com (override with CLAWDHUB_REGISTRY or --registry)
- Default workdir: cwd (falls back to LeonAgent workspace); install dir: ./skills (override with --workdir / --dir / CLAWDHUB_WORKDIR)
- Update command hashes local files, resolves matching version, and upgrades to latest unless --version is set
