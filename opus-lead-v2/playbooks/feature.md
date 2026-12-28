# Feature or refactor

1. Trace the affected boundary. Define the public behavior, data shape, error
   cases and constraints that must survive the change. For refactors capture
   representative behavior before edits.
2. Resolve shared interfaces and prerequisites first. Assign the smallest
   coherent unit to a Builder with paths, acceptance examples and target checks.
   Default to one implementation. No competing checkouts.
3. Have the Builder add or update meaningful tests and run focused checks.
   If work was split, verify callers and combined changes in one checkout.
4. Review against the original examples, including a negative case. Confirm
   the observable outcome after fixes. Stop at the requested delivery boundary.
