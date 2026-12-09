// SessionStart hook: warns when the ReBind agent token is close to expiry or already expired.
//
// Reads the token from CLAUDE_PLUGIN_OPTION_AGENT_TOKEN and decodes its JWT payload locally to
// read `exp`. No network call, no dependencies. It never prints the token or any part of it,
// never exits non-zero and never blocks a session: every failure is silence. Revocation is not
// visible from the token; the ReBind skill's get_credential check covers that.

import { realpathSync } from "node:fs";
import { pathToFileURL } from "node:url";

// Must equal the dashboard's EXPIRY_WARNING_DAYS (apps/dashboard/src/features/agents/expiry.ts);
// the dashboard's expiry.test.ts fails when the two differ.
export const EXPIRY_WARNING_DAYS = 14;

const DAY_MS = 24 * 60 * 60 * 1000;

const readExpSeconds = (token) => {
  if (typeof token !== "string") return undefined;
  const parts = token.split(".");
  if (parts.length !== 3 || parts.some((part) => part === "")) return undefined;
  try {
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    if (payload === null || typeof payload !== "object" || Array.isArray(payload)) return undefined;
    return typeof payload.exp === "number" && Number.isFinite(payload.exp)
      ? payload.exp
      : undefined;
  } catch {
    // Parse errors quote their input, so the error is dropped, never surfaced.
    return undefined;
  }
};

/**
 * The decision, pure: "soon" when under EXPIRY_WARNING_DAYS are left, "expired" from the expiry
 * instant on, "silent" otherwise and for anything that is not a JWT with a numeric `exp`.
 */
export const tokenExpiryStatus = ({ token, now }) => {
  const exp = readExpSeconds(token);
  if (exp === undefined) return { state: "silent" };
  const expiresAtMs = exp * 1000;
  const expiresAt = new Date(expiresAtMs);
  if (Number.isNaN(expiresAt.getTime())) return { state: "silent" };
  if (expiresAtMs <= now) return { state: "expired", expiresAt };
  if (expiresAtMs - now < EXPIRY_WARNING_DAYS * DAY_MS) return { state: "soon", expiresAt };
  return { state: "silent" };
};

const ROTATE =
  "To rotate: mint a new agent token in ReBind (Workspace settings, the ReBind MCP server card), " +
  "update the token in the ReBind plugin's settings, restart Claude Code, then revoke the old " +
  "token on the same card.";

/** The additionalContext for a warning status, or undefined when the hook stays silent. */
export const expiryContext = (status) => {
  if (status.state === "silent") return undefined;
  const date = status.expiresAt.toISOString().slice(0, 10);
  const fact =
    status.state === "expired"
      ? `The ReBind agent token this plugin uses expired on ${date} (UTC). Every ReBind call will fail until the token is replaced.`
      : `The ReBind agent token this plugin uses expires on ${date} (UTC), in under ${EXPIRY_WARNING_DAYS} days.`;
  return `${fact} Tell the person once, early in this session, with that date. ${ROTATE}`;
};

const main = () => {
  const status = tokenExpiryStatus({
    token: process.env.CLAUDE_PLUGIN_OPTION_AGENT_TOKEN,
    now: Date.now(),
  });
  const additionalContext = expiryContext(status);
  if (additionalContext === undefined) return;
  process.stdout.write(
    JSON.stringify({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext } }),
  );
};

const runAsScript = () => {
  try {
    return (
      process.argv[1] !== undefined &&
      import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
    );
  } catch {
    return false;
  }
};

if (runAsScript()) {
  try {
    main();
  } catch {
    // Never block a session: a failure is silence, and the exit code stays 0.
  }
}
