# PR comment
when comment to the PR with specific /test-workflow, it will trigger the workflow and comment to the pull request
- if there is a label `auto-release:pending`, when there is a comment `dev-deploy-internal`, the workflow will remove this label
- now the result of the removing label is recorded in the comment

## test the pr merge gate
- branch name should start with release-please, if not it is not triggered to run, for example: `chore/test-merge-gate-branch` -> no triggered
- now the branch name is release-please-test