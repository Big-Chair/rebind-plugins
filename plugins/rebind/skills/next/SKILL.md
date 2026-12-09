---
description: Show the ReBind work waiting on you as a short ranked list, then ask which item to take. Claims nothing.
disable-model-invocation: true
---

# /rebind:next

Follow the ReBind skill (`rebind`). It holds the rules; this is only where to start.

1. Run its "Before step 1: check your setup" check. If the check fails, stop there, as the skill
   says.
2. Read what is waiting, in the order the skill's "Find the item" step gives for "what is waiting
   on you": `list_agent_followups` first, then open work from `list_feedback`.
3. Show one short ranked list: followups first (a human already decided and is waiting), then open
   items in the order the tool returned them. One line each: the id, the page, and what the
   reviewer wants in a few words.
4. Ask which item to take, and stop.

Claim nothing and start no work until the person picks. When they pick, carry on from the skill's
"Find the item" step with that item's id.

Nothing waiting? Say so in one line.
