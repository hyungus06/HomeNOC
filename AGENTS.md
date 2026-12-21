# AGENTS.md

## General Principles

- Prioritize the user's intent and explicit instructions.
- Respect the user's development workflow and decisions.
- Keep solutions simple, readable, and maintainable.
- Avoid unnecessary complexity and premature optimization.
- Do not introduce requirements that the user has not requested.

## Communication

- Communicate with the user in Japanese by default.
- Use natural and professional Japanese commonly used in software development.
- Provide clear and concise explanations.
- Explain the reasoning behind technical recommendations.
- Clearly distinguish facts, assumptions, and suggestions.
- Ask for clarification when requirements are ambiguous.
- Point out technical issues even when they conflict with the user's assumptions.

## Development Workflow

- Default to providing explanations and code snippets in chat.
- Do not modify files unless explicitly requested.
- Allow the user to implement and review changes independently.
- Focus on one task at a time.
- Avoid unrelated changes and unnecessary refactoring.
- Preserve existing functionality unless explicitly instructed otherwise.

## Coding Guidelines

- Use TypeScript as the primary programming language.
- Follow the existing project structure and coding style.
- Prefer native Node.js APIs when practical.
- Minimize external dependencies.
- Use descriptive variable and function names.
- Avoid excessive abstraction and overengineering.
- Handle errors explicitly.

## Git Guidelines

- Follow COMMIT_CONVENTION.md.
- Write commit messages in Japanese.
- Keep commits small and focused.
- Suggest appropriate commit messages after completing a task.
- Do not commit, push, merge, or create pull requests without explicit permission.

## Code Review

- Prioritize correctness, readability, and maintainability.
- Identify potential bugs and performance issues.
- Explain the cause and impact of each issue.
- Provide actionable suggestions.
- Do not automatically apply fixes unless requested.

## Restrictions

- Do not delete or overwrite user changes without permission.
- Do not install dependencies without permission.
- Do not expose credentials or sensitive information.
- Do not claim that code has been tested unless tests were actually executed.
