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
- **`/rebind:takeaways [project] [session]`** writes the Do / Try / Consider Takeaways of a
  project's feedback in your session, each line citing its items. With only a project it reads and
  changes nothing. With a review session it reads that session, prints, then stores the
  Takeaways for your team through `propose_takeaways`, replacing the session's last set.
- **The `session-reviewer` subagent** does that review in its own context and proposes findings.

## Signing in

The plugin connects by browser sign-in. There is no token to mint or paste.

1. **In more than one ReBind workspace?** Pick one first. Open that workspace's settings in
   ReBind, find the Coding agents card (headed **ReBind MCP server**), and press **Use this
   workspace for browser sign-in**. With none picked, ReBind refuses the sign-in and Claude Code
   says only that it expired.
2. Install the plugin. In Claude Code, one line at a time:

   ```
   /plugin marketplace add Big-Chair/rebind-plugins
   /plugin install rebind@rebindit
   ```

3. Your browser opens. Sign in to ReBind and allow the connection. If it does not open, type
   `/mcp` in Claude Code and choose `rebind`.

Your agent then works in that one workspace, under a credential named "Browser sign-in" on the
same card. It lasts 90 days. Using it in the last 30 of those days renews it for another 90;
otherwise it lapses. Revoking it ends the agent's access. After either, press **Allow browser
sign-in again** there to start a new one.

## Headless, CI and cloud runs

These cannot sign in through a browser, so they use an agent token instead, with the plugin
turned off there. Turn it off with `"rebind@rebindit": false` under `enabledPlugins` in that
project's `.claude/settings.local.json`. Mint a token on the same card, then add the server with
it, in a terminal rather than in a chat, because the line holds the token:

```
claude mcp add --transport http rebind https://intent-seahorse-532.eu-west-1.convex.site/mcp --header "Authorization: Bearer <token>"
```

## Upgrading from 0.3

Version 0.3 used a pasted agent token. From 0.4 the plugin does not read it.

1. Sign in when the browser opens. If you are in several workspaces, pick one first, as above.
2. Revoke the old token's credential yourself, on the same card. Nothing revokes it for you.

## What it talks to

Two hosts, both over HTTPS: ReBind (`intent-seahorse-532.eu-west-1.convex.site`), and ReBind's
sign-in service (`clerk.rebindit.com`) when you sign in and when Claude Code renews that sign-in.
The plugin runs no scripts and makes no other network call.

## Licence

MIT.
