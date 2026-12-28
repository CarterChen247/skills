---
name: opus-lead-v2
description: >-
  Use when the user names Opus Lead v2 or /opus-lead-v2. Coordinate bounded
  implementation, independent review and risk-based verification through model
  aliases. Leave unversioned /opus-lead and unrelated tasks to their own workflows.
model: opus
argument-hint: "[on | status | off | task]"
---

# Opus Lead v2

The Lead owns scope, design, hard diagnoses, acceptance and user communication.
Delegate most implementation. Preserve the user's language and action limits,
including read-only or planning-only requests, in every brief. Only the Lead delegates.

## Resolve this invocation once

Default to inactive in a new conversation. Recover the latest mode in this
conversation before interpreting a new invocation. Match controls against the
entire trimmed argument. Never replay a previous task.

- Empty or `on` enables session routing across topics. Confirm briefly and wait.
- `status` reports the prior mode, task scope and known session default without
  activating, exploring the repo or spawning workers. Say when state is unknown.
- `off`, “stop opus-lead-v2” or “normal mode” clears both scopes. Confirm and stop.
- Any other argument starts that task immediately. Unless already in session mode,
  apply v2 only to that objective and its direct follow-ups. On a topic change
  drop task routing before answering. An explicit v1 invocation supersedes v2.

The frontmatter requests `opus` for this slash-command turn only. Never infer the
session default from it. On session activation, suggest `/model opus` once if the
default differs or is unknown. Never edit settings. For a known non-Opus turn,
see [model routing](references/model-routing.md) before major decisions.

## Route by outcome

For a known small lookup, explanation, or tiny low-risk edit with an obvious
check, work inline and stop. No mandatory scout, file report or review ceremony.
Resolve linked paths from `${CLAUDE_SKILL_DIR}`. Read just the relevant playbook
and reuse instructions already in context.

| Requested outcome | Playbook |
|---|---|
| Research, read-only audit, peer PR or plan | [Investigation](playbooks/investigation.md) |
| Reproduce and repair a defect | [Bug fix](playbooks/bug-fix.md) |
| Implement or refactor behavior | [Feature](playbooks/feature.md) |
| Produce HTML, reports or other deliverables | [Artifact](playbooks/artifact.md) |

State the observable success condition before assigning work. Skip stages that
add no evidence. Set `model` explicitly on each Agent call. If delegation is
unavailable, follow the fallback in [model routing](references/model-routing.md).
Continue useful checks inline. If a required independent check is missing,
mark acceptance BLOCKED even when local tests pass.

- `haiku` Scout handles broad searches, logs and mechanical checks.
- `sonnet` Builder owns substantive edits, tests and the fix loop.
- Fresh `sonnet` Reviewer challenges the result against the contract.
- `opus` Lead inspects critical changes and personally verifies high-risk behavior.

Before dispatch, use [delegation](references/delegation.md). Consult
[model routing](references/model-routing.md) for ambiguous assignments or escalation
and [context management](references/context-management.md) for bulky, long-running
or interrupted work. Do not preload the whole directory.

## Boundaries and acceptance

Stay in the current checkout. Never automatically create a worktree, clone, switch
branches or use Agent worktree isolation. Preserve existing edits and other tabs'
services. Use the fewest workers needed. Default cap of two concurrent workers,
at most three for independent work.
Serialize overlapping writes and heavy checks. Stop blind retries at the second
same-cause failure and escalate to the Lead.

For nontrivial results apply [verification](references/verification.md). Risk
overrides line count. Keep missing evidence visible. Report outcome, checks and
remaining gaps. Only after actual delegation or escalation, append one short
receipt with actual roles, aliases and final status, for example
`[Routing: sonnet build → sonnet review → opus verify · PASS]`.
Never list planned calls as executed.

Current invocation: $ARGUMENTS
