# Code Conventions and Style Guide

## Naming Conventions

### Files

#### Components
- **TypeScript**: `{name}.component.ts`
- **Template**: `{name}.component.html`
- **Styles**: `{name}.component.scss`
- **Example**: `internal-outgoing.component.ts`

#### Services
- **Pattern**: `{name}.service.ts`
- **Example**: `document.service.ts`, `auth.service.ts`

#### Use Cases
- **Pattern**: `{action}-{entity}.use-case.ts` (kebab-case)
- **Examples**:
  - `get-documents.use-case.ts`
  - `create-document.use-case.ts`
  - `update-document.use-case.ts`
  - `delete-document.use-case.ts`

#### Repositories
- **Abstract**: `{entity}.repository.ts`
- **Implementation**: `{entity}.repository-impl.ts`
- **Examples**:
  - `document.repository.ts` (abstract)
  - `document.repository-impl.ts` (concrete)

#### Entities
- **Pattern**: `{name}.entity.ts`
- **Examples**:
  - `document.entity.ts`
  - `document-filters.entity.ts`
  - `create-document.entity.ts`

#### DTOs
- **Pattern**: `{name}.dto.ts`
- **Location**: `data/models/`
- **Example**: `document.dto.ts`

#### Mappers
- **Pattern**: `{name}.mapper.ts`
- **Location**: `data/mappers/`
- **Example**: `document.mapper.ts`

#### Enums
- **Pattern**: `{name}.enum.ts`
- **Location**: `data/enums/` or `core/enums/`
- **Example**: `document-status.enum.ts`

#### Routes
- **Pattern**: `{feature-name}.routes.ts`
- **Location**: Feature root directory
- **Example**: `documents.routes.ts`

#### Providers
- **Pattern**: `{feature-name}.providers.ts`
- **Location**: Feature root directory
- **Example**: `documents.providers.ts`

#### Guards
- **Pattern**: `{name}.guard.ts`
- **Location**: `shared/guards/`
- **Example**: `authentication.guard.ts`

#### Interceptors
- **Pattern**: `{name}.interceptor.ts`
- **Location**: `shared/interceptors/`
- **Example**: `token.interceptor.ts`

#### Directives
- **Pattern**: `{name}.directive.ts`
- **Location**: `shared/directive/`
- **Example**: `visible.directive.ts`

#### Pipes
- **Pattern**: `{name}.pipe.ts`
- **Location**: `shared/pipes/`
- **Example**: `date-format.pipe.ts`

#### Utils
- **Pattern**: `{name}.utils.ts`
- **Location**: `shared/utils/`
- **Example**: `date.utils.ts`

#### Constants
- **Pattern**: `{name}.ts`
- **Location**: `shared/constants/`
- **Example**: `document-types.ts`

### Classes and Interfaces

#### Components
- **Pattern**: `{Name}Component` (PascalCase)
- **Example**: `InternalOutgoingComponent`, `DocumentTableComponent`

#### Services
- **Pattern**: `{Name}Service` (PascalCase)
- **Example**: `DocumentService`, `AuthService`

#### Use Cases
- **Pattern**: `{Action}{Entity}UseCase` (PascalCase)
- **Examples**:
  - `GetDocumentsUseCase`
  - `CreateDocumentUseCase`
  - `UpdateDocumentUseCase`

#### Repositories
- **Abstract**: `{Entity}Repository` (PascalCase)
- **Implementation**: `{Entity}RepositoryImpl` (PascalCase)
- **Examples**:
  - `DocumentRepository` (abstract)
  - `DocumentRepositoryImpl` (concrete)

#### Entities
- **Pattern**: `{Name}Entity` (PascalCase)
- **Examples**:
  - `DocumentEntity`
  - `DocumentFiltersEntity`
  - `CreateDocumentEntity`

#### DTOs
- **Pattern**: `{Name}Dto` (PascalCase)
- **Example**: `DocumentDto`, `CreateDocumentDto`

#### Interfaces
- **Pattern**: PascalCase
- **Examples**: `GetDocumentEntity`, `ApiResponse<T>`

### Selectors

#### Components
- **Pattern**: `app-{kebab-case}`
- **Examples**:
  - `app-internal-outgoing`
  - `app-document-table`
  - `app-button`

#### Directives
- **Pattern**: `app{camelCase}`
- **Examples**:
  - `appVisible`
  - `appClickOutside`

### Variables and Functions

#### Variables
- **Pattern**: camelCase
- **Examples**:
  - `documentList`
  - `isLoading`
  - `currentUser`

#### Functions
- **Pattern**: camelCase
- **Examples**:
  - `loadDocuments()`
  - `handleSubmit()`
  - `onPageChange()`

#### Constants
- **Pattern**: UPPER_SNAKE_CASE
- **Examples**:
  - `MAX_PAGE_SIZE`
  - `DEFAULT_PAGE_COUNT`
  - `API_BASE_URL`

#### Signals
- **Pattern**: camelCase
- **Examples**:
  - `documents = signal<DocumentEntity[]>([])`
  - `isLoading = signal(false)`
  - `filter = signal<FilterEntity>({...})`

#### Computed Signals
- **Pattern**: camelCase
- **Examples**:
  - `filteredDocuments = computed(() => {...})`
  - `totalCount = computed(() => {...})`

## File Organization

### Path Aliases

**Always use path aliases instead of relative paths:**

- `@app/*` → `src/app/*`
- `@features/*` → `src/app/features/*`
- `@shared/*` → `src/app/shared/*`
- `@env/*` → `src/environments/*`
- `@environments/*` → `src/environments/*`
- `@assets/*` → `src/assets/*`

**Examples:**

```typescript
// ✅ Good
import { DocumentEntity } from '@features/documents/core/entities/document.entity';
import { ButtonComponent } from '@shared/components/button/button.component';
import { environment } from '@env/environment';

// ❌ Bad
import { DocumentEntity } from '../../../core/entities/document.entity';
import { ButtonComponent } from '../../../../shared/components/button/button.component';
```

### Import Order

1. **Angular imports** (`@angular/*`)
2. **External library imports** (rxjs, moment, etc.)
3. **Internal imports** (grouped by path alias):
   - `@app/*`
   - `@env/*` or `@environments/*`
   - `@core/*`
   - `@shared/*`
   - `@features/*`
   - `@assets/*`
4. **Relative imports** (only within same directory)

Each group separated by blank line. Alphabetize within groups.

**Example:**

```typescript
import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import { DocumentEntity } from '@features/documents/core/entities/document.entity';
import { GetDocumentsUseCase } from '@features/documents/core/use-cases/get-documents.use-case';
import { ButtonComponent } from '@shared/components/button/button.component';
import { environment } from '@env/environment';
```

## Code Style

### TypeScript

#### Type Definitions
- Prefer `interface` over `type` for object shapes
- Use `readonly` for immutable properties
- Define explicit return types for public methods

```typescript
// ✅ Good
export interface DocumentEntity {
  readonly id: string;
  title: string;
  status: DocumentStatus;
}

// ❌ Bad
export type DocumentEntity = {
  id: string;
  title: string;
};
```

#### Type Safety
- Avoid `any`, use `unknown` when type is truly unknown
- Use type guards for type narrowing
- Use type assertions sparingly

```typescript
// ✅ Good
function isDocumentEntity(obj: unknown): obj is DocumentEntity {
  return typeof obj === 'object' && obj !== null && 'id' in obj;
}

// ❌ Bad
function processData(data: any) {
  // ...
}
```

### Angular Components

#### Standalone Components
- Always use standalone components (no NgModules)
- Use `imports` array for dependencies

```typescript
// ✅ Good
@Component({
  selector: 'app-document-list',
  standalone: true,
  imports: [ButtonComponent, DocumentTableComponent],
  templateUrl: './document-list.component.html'
})
export class DocumentListComponent {}

// ❌ Bad
@Component({
  selector: 'app-document-list',
  templateUrl: './document-list.component.html'
})
export class DocumentListComponent {}
```

#### Dependency Injection
- Use `inject()` function, not constructor injection

```typescript
// ✅ Good
export class DocumentListComponent {
  private useCase = inject(GetDocumentsUseCase);
  private destroyRef = inject(DestroyRef);
}

// ❌ Bad
export class DocumentListComponent {
  constructor(private useCase: GetDocumentsUseCase) {}
}
```

#### Component I/O
- Use `input()` and `output()` for component I/O

```typescript
// ✅ Good
export class ButtonComponent {
  label = input<string>('');
  onClick = output<void>();
}

// ❌ Bad
export class ButtonComponent {
  @Input() label = '';
  @Output() onClick = new EventEmitter<void>();
}
```

#### State Management
- Use Signals for component state
- Use `computed()` for derived state

```typescript
// ✅ Good
export class DocumentListComponent {
  documents = signal<DocumentEntity[]>([]);
  isLoading = signal(false);
  
  filteredDocuments = computed(() => {
    return this.documents().filter(/* ... */);
  });
}

// ❌ Bad
export class DocumentListComponent {
  documents: DocumentEntity[] = [];
  isLoading = false;
}
```

#### Subscription Management
- Use `takeUntilDestroyed()` with `DestroyRef`

```typescript
// ✅ Good
export class DocumentListComponent {
  private destroyRef = inject(DestroyRef);
  
  loadData() {
    this.useCase.execute()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(/* ... */);
  }
}

// ❌ Bad
export class DocumentListComponent implements OnDestroy {
  private destroy$ = new Subject<void>();
  
  loadData() {
    this.useCase.execute()
      .pipe(takeUntil(this.destroy$))
      .subscribe(/* ... */);
  }
  
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
```

### RxJS Patterns

#### Operator Chaining
- Use `pipe()` for operator chaining

```typescript
// ✅ Good
this.dataSource.getData()
  .pipe(
    map(data => transform(data)),
    filter(item => item.isValid),
    catchError(error => handleError(error))
  )
  .subscribe(/* ... */);

// ❌ Bad
this.dataSource.getData()
  .map(data => transform(data))
  .filter(item => item.isValid)
  .subscribe(/* ... */);
```

#### Error Handling
- Handle errors in subscribe or catchError

```typescript
// ✅ Good
this.useCase.execute()
  .pipe(takeUntilDestroyed(this.destroyRef))
  .subscribe({
    next: (data) => this.data.set(data),
    error: (error) => this.handleError(error)
  });

// ✅ Also Good
this.useCase.execute()
  .pipe(
    catchError(error => {
      this.handleError(error);
      return EMPTY;
    }),
    takeUntilDestroyed(this.destroyRef)
  )
  .subscribe(/* ... */);
```

### Styling

#### Tailwind CSS
- Prefer Tailwind utility classes for styling
- Use SCSS for complex component-specific styles

```html
<!-- ✅ Good -->
<button class="px-4 py-2 bg-primary text-white rounded-lg">
  Submit
</button>

<!-- ✅ Also Good for Complex Styles -->
<button class="custom-button">
  Submit
</button>
```

```scss
// custom-button.component.scss
.custom-button {
  // Complex styles here
  position: relative;
  
  &::before {
    content: '';
    // ...
  }
}
```

#### CSS Variables
- Use CSS custom properties from theme

```scss
// ✅ Good
.component {
  color: var(--color-primary);
  background: var(--color-surface);
}

// ❌ Bad
.component {
  color: #0094ff;
  background: #ffffff;
}
```

## Directory Structure

### Feature Structure
```
features/{feature-name}/
├── core/
│   ├── entities/
│   ├── repositories/
│   └── use-cases/
├── data/
│   ├── repositories/
│   ├── data-sources/
│   ├── models/
│   ├── mappers/
│   └── enums/
├── presentation/
│   ├── pages/
│   └── components/
├── {feature-name}.providers.ts
└── {feature-name}.routes.ts
```

### Shared Structure
```
shared/
├── components/
├── services/
├── guards/
├── interceptors/
├── directive/
├── pipes/
├── utils/
├── constants/
├── types/
└── layout/
```

## Best Practices

1. **Always use path aliases** - Never use relative paths like `../../../`
2. **Follow naming conventions** - Consistency is key
3. **Use standalone components** - No NgModules
4. **Use `inject()` for DI** - Not constructor injection
5. **Use Signals for state** - Modern reactive patterns
6. **Handle subscriptions** - Use `takeUntilDestroyed()`
7. **Type everything** - Avoid `any`, use proper types
8. **Organize imports** - Follow import order rules
9. **Document complex logic** - Add comments where needed
10. **Keep components small** - Extract logic to services/use cases

## Examples

### Complete Component Example

```typescript
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { DocumentEntity } from '@features/documents/core/entities/document.entity';
import { GetDocumentsUseCase } from '@features/documents/core/use-cases/get-documents.use-case';
import { ButtonComponent } from '@shared/components/button/button.component';

@Component({
  selector: 'app-document-list',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './document-list.component.html',
  styleUrl: './document-list.component.scss'
})
export default class DocumentListComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  private getDocumentsUseCase = inject(GetDocumentsUseCase);
  
  documents = signal<DocumentEntity[]>([]);
  isLoading = signal(false);
  
  ngOnInit(): void {
    this.loadDocuments();
  }
  
  loadDocuments(): void {
    this.isLoading.set(true);
    this.getDocumentsUseCase.execute({ page: 1, count: 10 })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (docs) => {
          this.documents.set(docs);
          this.isLoading.set(false);
        },
        error: () => {
          this.isLoading.set(false);
        }
      });
  }
}
```
