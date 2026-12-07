# Test workflow via PR comment

Goal: prove the **`issue_comment` → create** path runs a **test workflow**.

## Requirement

`issue_comment` workflows only load from the **default branch**.

The test workflow file must be on **`develop`** (or whatever the repo default is).  
If it only exists on a feature branch, commenting does nothing.

## Steps

1. Put the test workflow on the **default branch** — merge the PR, or copy it into a sandbox repo’s default branch.
2. Open any PR against that default branch.
3. Comment on the PR with the slash command the test workflow listens for.
4. Check **Actions** for the test workflow:
   - A new run appears for the comment
   - The job runs (not skipped)
   - Any expected bot comments show up on the PR

## Reminder

- Do **not** rely on a `push` trigger for this test — if the job `if` requires `github.event.comment`, push runs are skipped.
- Bots are ignored; the comment must match what the test workflow expects.
