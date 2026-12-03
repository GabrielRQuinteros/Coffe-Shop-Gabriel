---
name: close-app
description: Closes everything this project may have left running (Astro dev/preview, Impeccable live server, Playwright report/UI and playwright-cli browsers showing the app) and removes the script Impeccable injects. Use it when the user asks to close, stop or kill the app.
---

# /close-app

Run the script from the project root. No confirmation needed: invoking this skill is the approval.

```
powershell -NoProfile -ExecutionPolicy Bypass -File .claude/skills/close-app/scripts/close-app.ps1
```

It only touches processes that belong to this project. Do not kill anything else by hand (never `taskkill /IM node.exe`).

Then tell the user, in their language and in one or two lines, what was closed. If the script exits with code 1, report what it says is still open.
