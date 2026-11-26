# Contributing to Conake Browser

Thanks for checking out Conake Browser.

This repository is the public collaboration hub. The main application source is private, so access is granted only when a task actually requires it.

## Start with a submission, not a pull request

For first contact, **do not fork the browser and do not open a pull request**.

Use one of the structured GitHub forms:

- [Apply to collaborate](https://github.com/menacing-aura/Conake-Browser-Collab/issues/new?template=collab-application.yml)
- [Submit a project or feature idea](https://github.com/menacing-aura/Conake-Browser-Collab/issues/new?template=project-idea.yml)
- [Report a reproducible bug](https://github.com/menacing-aura/Conake-Browser-Collab/issues/new?template=bug-report.yml)

The application form collects the information needed for review without publishing a private studio email address. New GitHub submissions can also trigger the repository owner's normal GitHub notification email, depending on GitHub notification settings.

## First-task rule

New collaborators start with one small, clearly defined task.

Good first tasks are:

- a reproducible bug fix
- a regression test
- a small UI improvement
- performance investigation
- documentation
- platform testing

The goal is to make sure the workflow works for both sides before increasing access or responsibility.

## After you are accepted

If you receive a scoped task and access to private source:

1. Do not develop directly on `core`.
2. Create a feature branch.
3. Keep the change focused on one task.
4. Run the relevant tests.
5. Open a pull request into `core` for the **code change**.
6. Explain what changed and how you tested it.
7. Wait for review before merging.

Pull requests are for reviewing code after a task is assigned. They are not the application system.

Example branch names:

- `fix/android-address-bar`
- `perf/tab-switching`
- `test/extensions-regression`
- `feature/bookmark-search`

## Security

Never request, share, or commit:

- GitHub passwords
- personal access tokens
- API keys
- Cloudflare credentials
- signing keys
- private account credentials

Secrets do not belong in source code, screenshots, issues, pull requests, or chat logs.

## Payment

Conake currently has no development budget. Contributions are voluntary and unpaid unless a separate written agreement explicitly says otherwise.

There are no required hours.

## Credit

Accepted contributors keep their Git commit attribution and may be recognized in project documentation.

## Conduct

Keep technical discussion focused and respectful. Critique code, not people. Avoid destructive changes, hidden behavior, credential collection, or code intended to weaken user security.

Small, reviewable changes beat giant mystery commits.
