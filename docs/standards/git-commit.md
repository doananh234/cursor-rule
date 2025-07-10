# Git Commit Standards

## Format

```
<type>(<scope>): [#taskid] <subject>

<body>

<footer>
```

## Types

- **feat**: New feature
- **fix**: Bug fix
- **docs**: Documentation
- **style**: Formatting
- **refactor**: Code restructuring
- **test**: Adding tests
- **chore**: Maintenance

## Examples

```
feat(auth): add user login functionality

Implement JWT-based authentication with refresh tokens
- Add login/logout endpoints
- Create auth middleware
- Update user model

Closes #123
```
