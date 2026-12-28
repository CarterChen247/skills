# Keep the main context small

- Start with a symbol, path or focused diff. Prefer a targeted CodeGraph query
  when available. Delegate wide exploration or long test loops. Shell output
  consumes the same context as file reads.
- Pass file pointers and task-local constraints. Keep raw logs in the worker.
  Ask for decisive lines, command status, relevant locations and omissions.
  Fetch more only to resolve a specific uncertainty.
- For a long proxy run prone to silent handback, a worker allowed to write may
  leave a compact digest in a unique task-local temporary file and return its
  path. Agree on the path first. Avoid secrets, full logs and repo artifacts.
  Honor read-only constraints. Remove only scratch files this task created.
- If a worker goes silent, check the agreed digest or task state and request
  the report once. Verify freshness and scope. Confirm the worker stopped
  writing before takeover. Without evidence mark that part BLOCKED.
- For compaction preserve mode, objective, snapshot, constraints, active owners,
  decision evidence, failed attempts and next check. Recover state from these
  pointers without replaying prior commands. Do not persist mode across tabs.
