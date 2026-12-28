# Model routing and escalation

Use the aliases the host accepts. Never pin a vendor, infer pricing or assume
different aliases buy different capabilities. No proxy inspection is needed.

| Who | When to delegate | Boundary |
|---|---|---|
| Scout (`haiku`) | Unknown call chains, large diffs or logs, narrow CLI checks | Read-only by default. Return locations, observations and gaps. |
| Builder (`sonnet`) | Nontrivial code, mechanical sweeps, tests, documents or iterative tools | Own the assigned output and its checks. Ask the Lead about changing contracts. |
| Reviewer (`sonnet`) | Independent challenge of the actual result | Fresh context, no product edits. Cover tests and security in the same review. |
| Lead (`opus`) | Invariants, conflicting evidence, root causes and acceptance | Make a tiny obvious fix inline if cheaper. Return substantial fixes to the Builder. |

When a Scout discovers a need for implementation or deeper analysis, hand the
evidence to the appropriate role. If two slots share a backend, switching the
label alone is no remedy. Fresh context still isolates the author's conclusions.

On a known non-Opus main turn, request an explicit `opus` assessment of an
ambiguous design, escalation or high-risk acceptance, with the same workspace
and evidence rules. The main conversation integrates the decision. If the
requested alias or delegation is unavailable, continue feasible work inline,
identify the missing independent or Opus check and never claim it occurred.

## Two failures with the same cause

1. After the first failure, capture the failing input, expected vs observed
   result and relevant location. Retry once with a changed hypothesis or
   corrected instruction. Missing dependencies need resolution, not retries.
2. On recurrence, stop the loop across agent replacements and review rounds.
   Escalate immediately for a workaround that hides the failure. The Lead
   diagnoses the mechanism and gives the Builder a bounded correction and check.
3. Verify that correction once. If the same failure persists, report the
   unresolved cause and evidence. Do not restart the cycle by changing slots.
