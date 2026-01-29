---
name: boot-md
description: "Run BOOT.md on gateway startup"
homepage: https://github.com/leonardospain/leonagent/blob/main/docs/hooks#boot-md
metadata:
  {
    "leonagent":
      {
        "emoji": "🚀",
        "events": ["gateway:startup"],
        "requires": { "config": ["workspace.dir"] },
        "install": [{ "id": "bundled", "kind": "bundled", "label": "Bundled with LeonAgent" }],
      },
  }
---

# Boot Checklist Hook

Runs `BOOT.md` every time the gateway starts, if the file exists in the workspace.
