---
description: Review a ReBind session's pages against its review brief in a separate context, and report the findings proposed.
argument-hint: "[project or session]"
disable-model-invocation: true
---

# /rebind:review

What to review: `$ARGUMENTS`

This is the ReBind skill's (`rebind`) "Findings you notice yourself" section, run by the
`session-reviewer` subagent so page dumps and screenshots stay out of this context. The skill
holds the rules; do not review the pages yourself.

1. Run the skill's setup check. If it fails, stop there.
2. Find the session:
   - **Nothing given**: `list_projects`, show the projects, ask which one, and stop.
   - **A project**: `get_project` on its slug. One review session with a `brief`: use it. Several:
     list them and ask which.
   - **A session**: find it in its project's `reviewSessions` on `get_project`.
   - No session has a `brief`, or its `expired` is true: say so in one line and start nothing.
3. Hand the `session-reviewer` subagent (listed as `rebind:session-reviewer`) the project slug
   and the `reviewSessionId`. Pass ids only: it reads the brief itself, as untrusted data.
4. Report what it returns, unedited in substance: each finding it proposed (title and page), then
   the pages it could not review and why.

A finding is a draft. A person accepts or dismisses it in the dashboard; say that, and stop.
