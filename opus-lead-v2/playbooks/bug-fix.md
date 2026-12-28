# Bug fix

1. Pin the failing input, event ordering, environment and expected behavior.
   Capture a baseline failure on the affected surface when possible. If it
   cannot be reproduced, distinguish a code-backed diagnosis from a hypothesis.
2. Narrow to the mechanism. For races, specify which operation owns state and
   which late events must be ignored. Prefer a deterministic ordering test over
   sleeps. Resolve ambiguous invariants before delegating a repair.
3. Have one Builder demonstrate the regression test fails for the intended
   reason, make the smallest repair and rerun it with relevant neighboring
   checks. Keep tests and implementation together unless truly independent.
4. Apply the review gate and repeat the original repro on the final version.
   A narrower test cannot prove an unobserved app symptom is gone. Report the
   root cause, repair, before/after evidence and any remaining gap.
