# ReBind plugin for Claude Code

Connects Claude Code to ReBind, so your agent can pick up client feedback, link each revision to
its branch, commit, PR and preview, and hand it back for a human to approve. The agent cannot
approve its own work.

## What it includes

- **The ReBind MCP server**, hosted. The plugin calls ReBind's own address over HTTPS; no process
  starts on your machine.
- **The ReBind skill**, which tells the agent how to work a feedback item end to end and where to
  stop for a person.
- **`/rebind:next`** lists the work waiting on your agent and asks which item to take.
- **`/rebind:fix [feedback link or id]`** works one item through to its revision, then stops.
- **`/rebind:review [project or session]`** reviews a session's pages against its review brief.
- **The `session-reviewer` subagent** does that review in its own context and proposes findings.

## The agent token

The plugin asks for one thing when you enable it: a ReBind agent token.

1. In ReBind, open **Workspace settings** and find the **ReBind MCP server** card.
2. Mint a token. It is shown once.
3. Paste it into the plugin's setup dialog.

Claude Code keeps the token in your operating system's credential store. A token expires after 90
days: mint a new one, update the plugin's token, restart Claude Code, then revoke the old one in
the same card.

## The expiry warning

At session start, a small hook reads your token's expiry date from the token itself. When fewer
than 14 days are left, or the token has already expired, Claude tells you once, with the date and
the steps to rotate. The hook makes no network call and never prints the token. It cannot see a
revoked token; the ReBind skill's setup check catches that.

## What it talks to

Only the ReBind host, over HTTPS, with your token in the `Authorization` header. Apart from the
expiry hook, which runs locally with Node, the plugin runs no scripts, and it makes no other
network call.

## Licence

MIT.
