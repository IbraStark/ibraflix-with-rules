# Cursor AI Development Rules

This directory contains standardized development rules and templates for Cursor AI assistance, following a plan-first development workflow.

## Directory Structure

```
.cursor/
├── rules/
│   └── .cursorrules          # Main rules file (automatically loaded by Cursor)
├── templates/
│   ├── PLANNED_INTERFACE.md  # Template for interface planning
│   ├── IMPLEMENTATION_PLAN.md # Template for technical implementation planning
│   └── TODO.md               # Template for task breakdown
├── docs/
│   ├── ARCHITECTURE.md       # Architecture documentation
│   ├── CONVENTIONS.md        # Naming conventions and code style
│   └── FEATURE_TEMPLATE.md   # Step-by-step feature creation guide
└── scripts/
    └── initialize-context.sh # Script to map project hierarchy
```

## Quick Start

### 1. Initialize Context

Before starting development, run the initialization script to map the project:

```bash
.cursor/scripts/initialize-context.sh
```

This provides context about:
- Feature structure
- Shared components and services
- Environment configurations
- Architecture patterns

### 2. Planning Phase

When starting a new feature or task:

1. **Create PLANNED_INTERFACE.md** (from template)
   - Focus on user experience and interface
   - Define inputs/outputs
   - Document user flows

2. **Create IMPLEMENTATION_PLAN.md** (from template)
   - Review `.cursorrules` and `PLANNED_INTERFACE.md`
   - Define technical approach
   - Map file structure
   - Identify dependencies

3. **Create TODO.md** (from template)
   - Break down implementation into atomic tasks
   - Follow Implement → Test → Verify cycle
   - Check off items as completed

### 3. Implementation

- Follow the rules in `.cursorrules`
- Reference `ARCHITECTURE.md` for structure patterns
- Follow `CONVENTIONS.md` for naming and style
- Use `FEATURE_TEMPLATE.md` as a step-by-step guide

## Key Files

### `.cursorrules`

The main rules file automatically loaded by Cursor. Contains:
- Tech stack definition
- Architecture patterns
- Naming conventions
- Code style guidelines
- Prohibited practices

### Templates

Use these templates when starting new features:

- **PLANNED_INTERFACE.md**: Define what you're building from a user perspective
- **IMPLEMENTATION_PLAN.md**: Define how you'll build it technically
- **TODO.md**: Break down the work into manageable tasks

### Documentation

Reference documentation for understanding the project:

- **ARCHITECTURE.md**: Explains Clean Architecture layers and patterns
- **CONVENTIONS.md**: Naming conventions and code style guide
- **FEATURE_TEMPLATE.md**: Step-by-step guide for creating features

## Workflow

### Standard Development Cycle

1. **Context First**
   ```bash
   .cursor/scripts/initialize-context.sh
   ```

2. **Plan Interface**
   - Copy `templates/PLANNED_INTERFACE.md`
   - Fill in interface specification
   - Focus on user experience

3. **Plan Implementation**
   - Copy `templates/IMPLEMENTATION_PLAN.md`
   - Review `.cursorrules` and architecture docs
   - Define technical approach

4. **Create TODO**
   - Copy `templates/TODO.md`
   - Break down into atomic tasks
   - Follow Implement → Test → Verify cycle

5. **Implement**
   - Follow `.cursorrules`
   - Reference `FEATURE_TEMPLATE.md`
   - Use path aliases (`@features/*`, `@shared/*`)
   - Follow Clean Architecture layers

6. **Verify**
   - Check against `CONVENTIONS.md`
   - Verify architecture compliance
   - Test functionality

## Key Principles

1. **Context Over Generation**: Always explore existing code before creating new
2. **Plan First**: Define interface and implementation before coding
3. **Clean Architecture**: Follow Core → Data → Presentation layers
4. **Path Aliases**: Always use `@features/*`, `@shared/*`, etc.
5. **Type Safety**: Use strict TypeScript, define entities
6. **Reactive Patterns**: Use signals and RxJS observables
7. **Dependency Injection**: Use `inject()`, not constructors
8. **Subscription Management**: Use `takeUntilDestroyed()`

## Reference Examples

- **Complete Feature**: `features/documents/` - Full implementation
- **Use Case**: `features/documents/core/use-cases/get-documents.use-case.ts`
- **Repository**: `features/documents/core/repositories/document.repository.ts`
- **Page Component**: `features/documents/presentation/pages/internal-outgoing/`

## Getting Help

- Check `.cursorrules` for coding standards
- Review `ARCHITECTURE.md` for structure patterns
- Consult `CONVENTIONS.md` for naming rules
- Follow `FEATURE_TEMPLATE.md` for step-by-step guidance

## Notes

- The `.cursorrules` file is automatically loaded by Cursor
- Templates should be copied and customized for each feature
- Documentation files are references, not templates
- The initialization script helps provide context to AI assistants
