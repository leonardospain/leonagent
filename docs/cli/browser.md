---
summary: "CLI reference for `leonagent browser` (profiles, tabs, actions, extension relay, remote serve)"
read_when:
  - You use `leonagent browser` and want examples for common tasks
  - You want to control a remote browser via `browser.controlUrl`
  - You want to use the Chrome extension relay (attach/detach via toolbar button)
---

# `leonagent browser`

Manage LeonAgent’s browser control server and run browser actions (tabs, snapshots, screenshots, navigation, clicks, typing).

Related:
- Browser tool + API: [Browser tool](/tools/browser)
- Chrome extension relay: [Chrome extension](/tools/chrome-extension)

## Common flags

- `--url <controlUrl>`: override `browser.controlUrl` for this command invocation.
- `--browser-profile <name>`: choose a browser profile (default comes from config).
- `--json`: machine-readable output (where supported).

## Quick start (local)

```bash
leonagent browser --browser-profile chrome tabs
leonagent browser --browser-profile leond start
leonagent browser --browser-profile leond open https://example.com
leonagent browser --browser-profile leond snapshot
```

## Profiles

Profiles are named browser routing configs. In practice:
- `leond`: launches/attaches to a dedicated LeonAgent-managed Chrome instance (isolated user data dir).
- `chrome`: controls your existing Chrome tab(s) via the Chrome extension relay.

```bash
leonagent browser profiles
leonagent browser create-profile --name work --color "#FF5A36"
leonagent browser delete-profile --name work
```

Use a specific profile:

```bash
leonagent browser --browser-profile work tabs
```

## Tabs

```bash
leonagent browser tabs
leonagent browser open https://github.com/leonardospain
leonagent browser focus <targetId>
leonagent browser close <targetId>
```

## Snapshot / screenshot / actions

Snapshot:

```bash
leonagent browser snapshot
```

Screenshot:

```bash
leonagent browser screenshot
```

Navigate/click/type (ref-based UI automation):

```bash
leonagent browser navigate https://example.com
leonagent browser click <ref>
leonagent browser type <ref> "hello"
```

## Chrome extension relay (attach via toolbar button)

This mode lets the agent control an existing Chrome tab that you attach manually (it does not auto-attach).

Install the unpacked extension to a stable path:

```bash
leonagent browser extension install
leonagent browser extension path
```

Then Chrome → `chrome://extensions` → enable “Developer mode” → “Load unpacked” → select the printed folder.

Full guide: [Chrome extension](/tools/chrome-extension)

## Remote browser control (`leonagent browser serve`)

If the Gateway runs on a different machine than the browser, run a standalone browser control server on the machine that runs Chrome:

```bash
leonagent browser serve --bind 127.0.0.1 --port 18791 --token <token>
```

Then point the Gateway at it using `browser.controlUrl` + `browser.controlToken` (or `LEONAGENT_BROWSER_CONTROL_TOKEN`).

Security + TLS best-practices: [Browser tool](/tools/browser), [Tailscale](/gateway/tailscale), [Security](/gateway/security)
