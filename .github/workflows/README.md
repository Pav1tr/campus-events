# Your pipeline goes here

This folder is where your CI/CD workflow files belong (for example
`ci.yml` and `rollback.yml`).

Nothing is here yet — on purpose. Check the problem statement's requirements:
lint → tests → build → staging → smoke → approval → production → rollback.

If you are using a different CI system (GitLab CI, Jenkins, or a local
Makefile pipeline), put its configuration at the repo root and update the
main README instead.
