---
summary: "Install LeonAgent declaratively with Nix"
read_when:
  - You want reproducible, rollback-able installs
  - You're already using Nix/NixOS/Home Manager
  - You want everything pinned and managed declaratively
---

# Nix Installation

The recommended way to run LeonAgent with Nix is via **[nix-leonagent](https://github.com/leonagent/nix-leonagent)** — a batteries-included Home Manager module.

## Quick Start

Paste this to your AI agent (Claude, Cursor, etc.):

```text
I want to set up nix-leonagent on my Mac.
Repository: github:leonagent/nix-leonagent

What I need you to do:
1. Check if Determinate Nix is installed (if not, install it)
2. Create a local flake at ~/code/leonagent-local using templates/agent-first/flake.nix
3. Help me create a Telegram bot (@BotFather) and get my chat ID (@userinfobot)
4. Set up secrets (bot token, Anthropic key) - plain files at ~/.secrets/ is fine
5. Fill in the template placeholders and run home-manager switch
6. Verify: launchd running, bot responds to messages

Reference the nix-leonagent README for module options.
```

> **📦 Full guide: [github.com/leonagent/nix-leonagent](https://github.com/leonagent/nix-leonagent)**
>
> The nix-leonagent repo is the source of truth for Nix installation. This page is just a quick overview.

## What you get

- Gateway + macOS app + tools (whisper, spotify, cameras) — all pinned
- Launchd service that survives reboots
- Plugin system with declarative config
- Instant rollback: `home-manager switch --rollback`

---

## Nix Mode Runtime Behavior

When `LEONAGENT_NIX_MODE=1` is set (automatic with nix-leonagent):

LeonAgent supports a **Nix mode** that makes configuration deterministic and disables auto-install flows.
Enable it by exporting:

```bash
LEONAGENT_NIX_MODE=1
```

On macOS, the GUI app does not automatically inherit shell env vars. You can
also enable Nix mode via defaults:

```bash
defaults write com.leonagent.mac leonagent.nixMode -bool true
```

### Config + state paths

LeonAgent reads JSON5 config from `LEONAGENT_CONFIG_PATH` and stores mutable data in `LEONAGENT_STATE_DIR`.

- `LEONAGENT_STATE_DIR` (default: `~/.leonagent`)
- `LEONAGENT_CONFIG_PATH` (default: `$LEONAGENT_STATE_DIR/leonagent.json`)

When running under Nix, set these explicitly to Nix-managed locations so runtime state and config
stay out of the immutable store.

### Runtime behavior in Nix mode

- Auto-install and self-mutation flows are disabled
- Missing dependencies surface Nix-specific remediation messages
- UI surfaces a read-only Nix mode banner when present

## Packaging note (macOS)

The macOS packaging flow expects a stable Info.plist template at:

```
apps/macos/Sources/LeonAgent/Resources/Info.plist
```

[`scripts/package-mac-app.sh`](https://github.com/leonagent/leonagent/blob/main/scripts/package-mac-app.sh) copies this template into the app bundle and patches dynamic fields
(bundle ID, version/build, Git SHA, Sparkle keys). This keeps the plist deterministic for SwiftPM
packaging and Nix builds (which do not rely on a full Xcode toolchain).

## Related

- [nix-leonagent](https://github.com/leonagent/nix-leonagent) — full setup guide
- [Wizard](/start/wizard) — non-Nix CLI setup
- [Docker](/install/docker) — containerized setup
