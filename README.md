# session-id

A Claude Code mod (terminal and Desktop) that shows the current session ID beside the prompt.

Click the session ID chip to copy the ID to the clipboard.

![The session ID chip beside the prompt in the Claude Desktop app](docs/screenshot.png)

## Install

At the prompt of a terminal session:

```
/plugin install session-id --marketplace getogrand/claude-desktop-mod-session-id
```

Answer `y` to add the marketplace, then choose a scope.

From a shell:

```bash
claude plugin install session-id --marketplace getogrand/claude-desktop-mod-session-id
```

In the Desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `getogrand/claude-desktop-mod-session-id`, then **Add plugin**.
