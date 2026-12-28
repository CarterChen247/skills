# Decide what to accept

Inspect the actual task delta against its starting state. Include relevant
commits, staged, unstaged and new files. A clean plain `git diff` alone can
miss all of these except unstaged edits. Check the delivered artifact directly.

## Choose the review depth

- **High risk at any size** — identity or access, money, migrations, persistence,
  concurrency, lifecycle, shared state and consequential shared business rules.
  Name the invariant, require a fresh Reviewer and have the Lead independently
  exercise the decisive behavior on the final version.
- **Substantive work** — use a fresh Reviewer for meaningful branching, changed
  interfaces, integration or nontrivial behavior. More than 50 changed lines
  or more than two files is a review signal. Purely mechanical edits, such as
  bulk translations with a reliable consistency check, may skip review.
- **Low risk** — a focused direct check suffices. For a read-only peer review,
  the fresh Reviewer can perform the primary review. Do not start a second
  review just to review the first. Never exceed the requested action scope.

## Independent challenge

Give a fresh read-only Reviewer the contract, actual artifact or delta, relevant
callers and objective evidence. Withhold the Builder's narrative, proposed verdict,
Lead's preferred answer and previous conclusions. Include contradictory evidence.

Ask for the smallest input or event order that violates the contract. Check
error paths, relevant security boundaries and whether tests would catch a broken
implementation. No separate test or security agents. A clean result is valid.
Require a command, observed and expected output or a precise code path. Distinguish
reproduced defects, static findings and unverified risks. No product edits.

## Lead decision

Inspect critical hunks and reconcile findings against the original goal. Reproduce
disputed or consequential claims when safe. Send concrete defects to the warm
Builder, then recheck the changed behavior and rerun affected checks. Re-review
new risks independently. Invalidate evidence for superseded versions.

For high risk, personally run a short decisive check or inspect direct behavioral
evidence from the intended runtime. A worker's verdict alone is insufficient.
For a review-only request, stay read-only and qualify anything not reproduced.

For React Native, confirm the checkout, Metro project root, bundle and running
target correspond to this change. A server on the usual port may serve another
tab's branch. Do not restart it or change branches. Run applicable local tests
and report runtime verification as missing if identity cannot be established.

Report PASS only when required checks for the requested outcome are supported.
Use ISSUES for unresolved confirmed defects and BLOCKED when a required check
cannot be completed. Include both defects and gaps if both exist. Distinguish
an assessment completed successfully from a change safe to ship.
