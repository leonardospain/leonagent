---
summary: "CLI reference for `leonagent plugins` (list, install, enable/disable, doctor)"
read_when:
  - You want to install or manage in-process Gateway plugins
  - You want to debug plugin load failures
---

# `leonagent plugins`

Manage Gateway plugins/extensions (loaded in-process).

Related:
- Plugin system: [Plugins](/plugin)
- Plugin manifest + schema: [Plugin manifest](/plugins/manifest)
- Security hardening: [Security](/gateway/security)

## Commands

```bash
leonagent plugins list
leonagent plugins info <id>
leonagent plugins enable <id>
leonagent plugins disable <id>
leonagent plugins doctor
leonagent plugins update <id>
leonagent plugins update --all
```

Bundled plugins ship with LeonAgent but start disabled. Use `plugins enable` to
activate them.

All plugins must ship a `leonagent.plugin.json` file with an inline JSON Schema
(`configSchema`, even if empty). Missing/invalid manifests or schemas prevent
the plugin from loading and fail config validation.

### Install

```bash
leonagent plugins install <path-or-spec>
```

Security note: treat plugin installs like running code. Prefer pinned versions.

Supported archives: `.zip`, `.tgz`, `.tar.gz`, `.tar`.

Use `--link` to avoid copying a local directory (adds to `plugins.load.paths`):

```bash
leonagent plugins install -l ./my-plugin
```

### Update

```bash
leonagent plugins update <id>
leonagent plugins update --all
leonagent plugins update <id> --dry-run
```

Updates only apply to plugins installed from npm (tracked in `plugins.installs`).
