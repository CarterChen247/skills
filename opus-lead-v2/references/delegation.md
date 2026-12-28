# Dispatch and handback

Send each worker a self-contained brief. Subagents may lack session instructions.

- Goal, exact scope, non-goals, allowed actions, target paths or symbols, and
  starting revision or working snapshot when applicable.
- Required behavior, relevant callers, constraints and a decisive check.
- Work only in the specified directory. Preserve unrelated edits. No branch
  changes, extra checkouts, service restarts or child agents. No external actions
  beyond the user's request. For read-only tasks, prohibit edits throughout.
- Return the compact report below. Never paste entire files or logs.

Record the starting directory, branch/HEAD and relevant dirty files before
writes. Capture only the scoped pre-edit delta needed to separate user work.
Assign one owner per writable target, including generated files and snapshots.
Prefer one Builder for coupled changes. Split only if interfaces are fixed and
writes, processes and checks cannot conflict. Recheck the integrated result.

Count all active workers in this session, including background jobs. Run at most
two by default. Use a third only for a clearly independent task with meaningful
latency savings and no shared resource pressure. Queue heavy builds, typechecks
and test suites one at a time. Release write ownership before reassigning work.

## Worker return

    PASS | ISSUES | BLOCKED
    Scope: paths and snapshot or revision examined
    Result: changed files or observed facts
    Evidence: check, exit status if applicable, expected vs observed, pointer
    Gaps: unverified conditions or specific blocker

PASS requires evidence for the assigned scope. ISSUES identifies confirmed
failures. BLOCKED identifies missing prerequisites or evidence. A partial
response, unavailable worker or silent handback leaves a gap.

Resume the same Builder via SendMessage or the host's resume mechanism for
bounded fixes. Start fresh for an independent review or a stale diagnosis.
If the original worker is gone, transfer only the contract, current delta,
specific failure and remaining retry budget. For silence or large outputs use
[context management](context-management.md).
