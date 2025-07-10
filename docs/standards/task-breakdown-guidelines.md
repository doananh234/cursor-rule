# Task Breakdown Guidelines

## Hierarchy Structure
1. **Epics** - High-level features or major components
2. **Features/Stories** - User-facing functionality
3. **Tasks** - Development work items
4. **Subtasks** - Granular implementation steps

## Task Sizing
- **Small**: 1-4 hours
- **Medium**: 4-8 hours  
- **Large**: 1-2 days
- **Epic**: Multiple sprints

## Acceptance Criteria
Each task should have:
- Clear definition of done
- Testable outcomes
- Dependencies identified
- Effort estimation

## Example Breakdown
```
Epic: User Management System
├── Feature: User Registration
│   ├── Task: Create registration API
│   │   ├── Subtask: Design user schema
│   │   ├── Subtask: Implement validation
│   │   └── Subtask: Add unit tests
│   └── Task: Build registration UI
└── Feature: User Authentication
    ├── Task: JWT implementation
    └── Task: Login/logout flows
```
