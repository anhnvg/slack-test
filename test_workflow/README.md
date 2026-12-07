# PR comment
when comment to the PR with specific /dev-deploy-internal, it will trigger the workflow and comment to the pull request
- if there is a label `auto-release:pending`, when there is a comment `dev-deploy-internal`, the workflow will remove this label
- now the result of the removing label is recorded in the comment

## test the pr merge gate
- branch name should start with release-please, if not it is not triggered to run, for example: `chore/test-merge-gate-branch` -> no triggered
- now the branch name is release-please-test

I now want to test if there is a branch release-please and I add a comment /release-complete, expected result is that the autorelease:pending label is added and the comment is updated with the body release complete and slack communicated!

Now add the comment on the pull request /release-complete to see it it can merge

Now test the `crease-internal` comment on release-please branch

Should have a checklist after `/dev-deploy-internal`
now open a new pr and test
