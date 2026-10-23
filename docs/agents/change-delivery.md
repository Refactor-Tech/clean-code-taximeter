# Change Delivery

Repository changes should be delivered through a short-lived branch and a pull request by default.

## Default workflow

1. Record the currently checked-out branch as the parent branch.
2. Create a new branch from the current commit before changing tracked files.
3. Use a descriptive branch name in the form `<type>/<short-kebab-case-description>`, where `type` normally matches the primary Conventional Commit type.
4. Keep commits focused. Use one commit when the changes form a single logical unit; use multiple commits when they represent distinct concerns that improve the readability of the history.
5. Validate the affected behavior before committing.
6. Push the new branch and open a pull request targeting the recorded parent branch.

Do this automatically for future repository changes unless the user explicitly requests a different delivery workflow or asks not to commit, push, or open a pull request.

## Conventional Commits

Commit messages and pull request titles must follow this form:

```text
<type>[optional scope]: <concise imperative description>
```

Use the narrowest appropriate type, commonly `feat`, `fix`, `refactor`, `test`, `docs`, `build`, `ci`, `chore`, `perf`, `style`, or `revert`. Add `!` or a `BREAKING CHANGE:` footer when the change is breaking.

Examples:

```text
feat(fares): support overnight pricing
fix(taximeter): reject negative distances
docs(agents): define change delivery workflow
```

## Commit boundaries

- Do not mix unrelated concerns in one commit.
- Do not rewrite or include unrelated pre-existing user changes.
- Order multiple commits so each one is understandable and leaves the repository in a coherent state when practical.
- Prefer the smallest number of commits that still makes the timeline clear.

## Pull requests

- Target the branch that was checked out when the work began, not an assumed default branch.
- Use a Conventional Commit title that summarizes the complete change.
- Keep the description concise and objective, with a short summary and the validation performed.
- Confirm the final diff and commit list against the parent branch before opening the pull request.
