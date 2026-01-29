---
summary: "Uninstall LeonAgent completely (CLI, service, state, workspace)"
read_when:
  - You want to remove LeonAgent from a machine
  - The gateway service is still running after uninstall
---

# Uninstall

Two paths:
- **Easy path** if `leonagent` is still installed.
- **Manual service removal** if the CLI is gone but the service is still running.

## Easy path (CLI still installed)

Recommended: use the built-in uninstaller:

```bash
leonagent uninstall
```

Non-interactive (automation / npx):

```bash
leonagent uninstall --all --yes --non-interactive
npx -y leonagent uninstall --all --yes --non-interactive
```

Manual steps (same result):

1) Stop the gateway service:

```bash
leonagent gateway stop
```

2) Uninstall the gateway service (launchd/systemd/schtasks):

```bash
leonagent gateway uninstall
```

3) Delete state + config:

```bash
rm -rf "${LEONAGENT_STATE_DIR:-$HOME/.leonagent}"
```

If you set `LEONAGENT_CONFIG_PATH` to a custom location outside the state dir, delete that file too.

4) Delete your workspace (optional, removes agent files):

```bash
rm -rf ~/leond
```

5) Remove the CLI install (pick the one you used):

```bash
npm rm -g leonagent
pnpm remove -g leonagent
bun remove -g leonagent
```

6) If you installed the macOS app:

```bash
rm -rf /Applications/LeonAgent.app
```

Notes:
- If you used profiles (`--profile` / `LEONAGENT_PROFILE`), repeat step 3 for each state dir (defaults are `~/.leonagent-<profile>`).
- In remote mode, the state dir lives on the **gateway host**, so run steps 1-4 there too.

## Manual service removal (CLI not installed)

Use this if the gateway service keeps running but `leonagent` is missing.

### macOS (launchd)

Default label is `com.leonagent.gateway` (or `com.leonagent.<profile>`):

```bash
launchctl bootout gui/$UID/com.leonagent.gateway
rm -f ~/Library/LaunchAgents/com.leonagent.gateway.plist
```

If you used a profile, replace the label and plist name with `com.leonagent.<profile>`.

### Linux (systemd user unit)

Default unit name is `leonagent-gateway.service` (or `leonagent-gateway-<profile>.service`):

```bash
systemctl --user disable --now leonagent-gateway.service
rm -f ~/.config/systemd/user/leonagent-gateway.service
systemctl --user daemon-reload
```

### Windows (Scheduled Task)

Default task name is `LeonAgent Gateway` (or `LeonAgent Gateway (<profile>)`).
The task script lives under your state dir.

```powershell
schtasks /Delete /F /TN "LeonAgent Gateway"
Remove-Item -Force "$env:USERPROFILE\.leonagent\gateway.cmd"
```

If you used a profile, delete the matching task name and `~\.leonagent-<profile>\gateway.cmd`.

## Normal install vs source checkout

### Normal install (install.sh / npm / pnpm / bun)

If you used `https://github.com/leonardospain/leonagent/blob/main/docs/install.sh` or `install.ps1`, the CLI was installed with `npm install -g leonagent@latest`.
Remove it with `npm rm -g leonagent` (or `pnpm remove -g` / `bun remove -g` if you installed that way).

### Source checkout (git clone)

If you run from a repo checkout (`git clone` + `leonagent ...` / `bun run leonagent ...`):

1) Uninstall the gateway service **before** deleting the repo (use the easy path above or manual service removal).
2) Delete the repo directory.
3) Remove state + workspace as shown above.
