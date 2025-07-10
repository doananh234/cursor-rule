# Code Standards

## Naming Conventions
- **Components/Interfaces/Classes**: PascalCase
- **Functions/Variables**: camelCase  
- **Constants**: SCREAMING_SNAKE_CASE
- **Interfaces**: Prefix with `I`
- **Types**: Prefix with `T`

## File Organization
- **React Components**: PascalCase
- **Utils/API/Redux**: camelCase
- **App Router**: kebab-case
- **Max 300 lines per file**

## TypeScript Guidelines
- Use strict mode
- Explicit types, avoid `any`
- Proper null checks

## React Patterns
- Functional components with hooks
- Extract complex logic to custom hooks
- Use React.memo, useMemo, useCallback judiciously

## Error Handling
- Always handle errors gracefully
- Meaningful error messages
- Proper logging (no sensitive data)

## Testing
- Descriptive test names: "should [behavior] when [condition]"
- Meaningful test coverage
