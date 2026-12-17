## Release process

[release-please](https://github.com/googleapis/release-please-action) turns merged work on `main` into a release. It keeps one release pull request that collects the changes, proposes the next version, and writes the changelog. Merging that pull request creates a Git tag and a GitHub Release.

```mermaid
flowchart LR
    A["1. Open PR<br/>semantic title<br/>(manual)"] --> B["2. Merge to main<br/>(manual)"]
    B --> C["3. Release PR<br/>created on push<br/>(automated)"]
    C --> D["4. Comment command<br/>triggers automation<br/>(automated)"]
    D --> E["5. /release-complete<br/>merge release PR<br/>unblock other PRs<br/>(automated)"]
    E --> F["6. Tag and GitHub Release<br/>(automated)"]

    classDef manual fill:#f5f5f5,stroke:#616161,color:#212121
    classDef auto fill:#e3f2fd,stroke:#1565c0,color:#0d47a1
    class A,B manual
    class C,D,E,F auto
```

Steps 1 and 2 are manual. Steps 3 to 6 run automatically.

### 1. Open a pull request with a semantic title

`.github/workflows/semantic-pull-request.yml` checks the title on open, edit, and new commits. The title must be a conventional commit with a scope, for example `feat(version): add version helper`. Allowed types are `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`, and `release`.

`feat` and `fix` are what release-please later turns into a version bump. A title without a type or a scope fails the check.

### 2. Merge to `main`

`.github/workflows/release-please.yml` runs on that push. If the new commits include releasable changes, release-please opens a pull request from `release-please--branches--main`, or updates the one that is already open.

That pull request accumulates the descriptions from the merged commits, updates `version.txt` and the changelog, and carries the `autorelease: pending` label. Further merges to `main` keep updating the same pull request until it is released.

### 3. Run the release from comments on that pull request

`.github/workflows/dev-deploy-internal.yml` listens for these comments, in this order:

1. `/release-process` adds a link to the repository wiki.
2. `/dev-deploy-internal` removes `autorelease: pending` and adds the internal-deploy checklist. `.github/workflows/release-merge-gate.yml` then fails this pull request until the label is back.
3. `/increase-internal-20%` (any percent from 1 to 100) adds a Play Store rollout checklist item.
4. `/release-complete` puts `autorelease: pending` back, adds the release checklist, waits for the gate to pass, and merges the pull request.

`/dev-reset` can be used after `/dev-deploy-internal` to put `autorelease: pending` back without merging.

### 4. Tag and GitHub Release

Merging the release pull request pushes to `main`. release-please creates the Git tag and the GitHub Release from the changelog it collected.

While `autorelease: pending` is missing, `release-merge-gate` also fails every other open pull request and comments `release-please is in-progress, stop merging now`. When the label is restored, those pull requests get `release-please is no longer blocking merges, you can merge now` and the gate is re-run. This stops other work landing on `main` in the middle of a release. It also means those pull requests cannot merge until the release finishes or someone comments `/dev-reset`.

### Before and after

| Area | Before | After | Comment |
| --- | --- | --- | --- |
| Release pull request | Created manually, with a risk of mistakes | Automated: release-please opens and updates it on each push to `main` | Removes manual PR creation |
| Testing and confirmation | Wait for testing, then confirm | Commands on the release PR run each step, and each step is recorded as a comment | Steps are recorded on the PR |
| Traceability | Not recorded on the pull request | Traceable history: each comment shows the checklist and a link to the run | Audit trail stays on the PR |
| Merging back | Merge back required | No merge back | Fewer steps after release |
| **Blocking other PRs** | No blocking | Other open PRs are blocked while the release is in progress | **Concern: other work cannot merge to `main` until the release finishes or `/dev-reset` is used** |
| Releases and tags | Created manually (easy to forget or mistype version/notes) | Automated: Git tag and GitHub Release with changelog are created when the release PR merges | Removes manual tagging |
| Jira | Manual input of the version | Automated input of the version | Version comes from release-please, not Jira |

## Tasks

| Task | Status | Notes |
| --- | --- | --- |
| 1. Semantic PR title | Done | |
| 2. release-please | Done | |
| 3. Comment on the release PR | In progress | |
| 3.1 `/release-process` | Done | |
| 3.2 `/dev-deploy-internal` (appVersionName and appVersionCode) | Done | Blocker: blocking other PRs needs discussion |
| 3.3 Automate `/increase-internal-<percent>%` | To do | Using the Google Play Developer API |

## Q&A

**1. What is the maximum number of days other PRs can be blocked?**

With this automation, the release process should be faster. QA and bug fixes take about 1 day, and the increased rollout takes about 2 days, so the maximum block is about 3 days. Blocked pull requests stay open until the release is done. For a minor release, other PRs should be blocked for no more than 1 day.

**2. When a developer wants to merge a PR into the release, what are the options?**

There are two ways:
1. Use `/dev-reset` to merge that PR into `main` or `develop`.
2. Comment on the release PR to repeat the build and QA process.


