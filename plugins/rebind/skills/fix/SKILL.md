---
description: Work one ReBind feedback item, given its dashboard link or id, through to the revision receipt, then stop at the human gate.
argument-hint: "[feedback link or id]"
disable-model-invocation: true
---

# /rebind:fix

The item: `$ARGUMENTS`

Follow the ReBind skill (`rebind`). It holds the rules; this is only where to start.

- **A link with a `/feedback/` segment**: the segment after `/feedback/` is the `feedbackItemId`.
- **A bare id**: that is the `feedbackItemId`.
- **A link with no `/feedback/` segment**: say so in one line and ask for the item. Do not guess
  one from the rest of the link.
- **Nothing given**: do what `/rebind:next` does, and claim nothing until the person picks.

With an id, run the skill's setup check, then start its loop at "Find the item" with that id and
work every step through to the revision receipt and the hand-back.

Then stop at the human gate, as the skill's "Hand it back" step says. A person decides in the
dashboard; you do not.
