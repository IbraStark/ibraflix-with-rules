# Architecture Documentation

## Overview

This Angular application follows **Clean Architecture** principles, organizing code into distinct layers with clear separation of concerns. The architecture ensures maintainability, testability, and scalability.

## Architecture Layers

### 1. Core Layer (`core/`)

The Core layer contains the business logic and domain models. It has **no dependencies** on external frameworks or the Data/Presentation layers.

#### Structure
```
core/
├── entities/          # Domain models and interfaces
├── repositories/      # Abstract repository interfaces
└── use-cases/         # Business logic orchestration
```

#### Entities (`entities/`)
- Define domain models as TypeScript interfaces
- Represent business concepts (e.g., `DocumentEntity`, `UserEntity`)
- Contain only data structure definitions, no logic
- Naming: `{Name}Entity`

**Example**:
```typescript
export interface DocumentEntity {
  id: string;
  title: string;
  status: DocumentStatus;
  createdAt: Date;
}
```

#### Repositories (`repositories/`)
- Abstract interfaces defining data access contracts
- Define methods that return Observables
- No implementation details
- Naming: `{Entity}Repository`

**Example**:
```typescript
@Injectable({ providedIn: 'root' })
export abstract class DocumentRepository {
  abstract getDocuments(filter: DocumentFiltersEntity): Observable<Page<DocumentEntity[]>>;
  abstract createDocument(document: CreateDocumentEntity): Observable<string>;
}
```

#### Use Cases (`use-cases/`)
- Orchestrate business logic
- Inject repositories (not data sources)
- Execute single business operations
- Return Observables for async operations
- Naming: `{Action}{Entity}UseCase`

**Example**:
```typescript
@Injectable({ providedIn: 'root' })
export class GetDocumentsUseCase {
  repo = inject(DocumentRepository);
  
  execute(filter: DocumentFiltersEntity) {
    return this.repo.getDocuments(filter);
  }
}
```

### 2. Data Layer (`data/`)

The Data layer handles data access, API communication, and data transformation. It implements the Core layer interfaces.

#### Structure
```
data/
├── repositories/      # Concrete repository implementations
├── data-sources/      # API clients and remote data access
├── models/           # DTOs (Data Transfer Objects)
├── mappers/          # DTO ↔ Entity transformations
└── enums/            # Feature-specific enumerations
```

#### Repository Implementations (`repositories/`)
- Concrete implementations of Core repository interfaces
- Inject data sources
- Use mappers to transform DTOs to Entities
- Handle data transformation and error mapping
- Naming: `{Entity}RepositoryImpl`

**Example**:
```typescript
@Injectable()
export class DocumentRepositoryImpl implements DocumentRepository {
  private dataSource = inject(RemoteDocumentDataSource);
  
  getDocuments(filter: DocumentFiltersEntity) {
    return this.dataSource.getDocuments(filter).pipe(
      map(response => DocumentMapper.toEntity(response))
    );
  }
}
```

#### Data Sources (`data-sources/`)
- HTTP clients for API communication
- Define API endpoints
- Handle HTTP requests/responses
- Return Observables with DTOs
- Naming: `{Entity}DataSource` or `Remote{Entity}DataSource`

**Example**:
```typescript
@Injectable({ providedIn: 'root' })
export class RemoteDocumentDataSource {
  private http = inject(HttpClient);
  
  getDocuments(filter: DocumentFiltersDto): Observable<ApiResponse<Page<DocumentDto[]>>> {
    return this.http.post<ApiResponse<Page<DocumentDto[]>>>(
      `${this.baseUrl}/documents/search`,
      filter
    );
  }
}
```

#### DTOs (`models/`)
- Data Transfer Objects for API communication
- Match API request/response structure
- May differ from domain entities
- Naming: `{Name}Dto`

**Example**:
```typescript
export interface DocumentDto {
  id: string;
  title: string;
  status: string;  // API returns string, Entity uses enum
  created_at: string;  // API uses snake_case
}
```

#### Mappers (`mappers/`)
- Transform DTOs to Entities and vice versa
- Handle data format conversions
- Provide type safety
- Naming: `{Entity}Mapper`

**Example**:
```typescript
export class DocumentMapper {
  static toEntity(dto: DocumentDto): DocumentEntity {
    return {
      id: dto.id,
      title: dto.title,
      status: this.mapStatus(dto.status),
      createdAt: new Date(dto.created_at)
    };
  }
  
  private static mapStatus(status: string): DocumentStatus {
    // Mapping logic
  }
}
```

### 3. Presentation Layer (`presentation/`)

The Presentation layer contains UI components and handles user interactions. It can import from Core and Data layers.

#### Structure
```
presentation/
├── pages/           # Route-level components
└── components/      # Feature-specific reusable components
```

#### Pages (`pages/`)
- Route-level components
- Orchestrate feature-level UI
- Inject use cases (not repositories)
- Manage component state with signals
- Handle user interactions
- Naming: `{PageName}Component`

**Example**:
```typescript
@Component({
  selector: 'app-document-list',
  standalone: true,
  imports: [DocumentTableComponent, ButtonComponent],
  templateUrl: './document-list.component.html'
})
export default class DocumentListComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  private getDocumentsUseCase = inject(GetDocumentsUseCase);
  
  documents = signal<Page<DocumentEntity[]>>({...});
  isLoading = signal(false);
  
  loadDocuments() {
    this.isLoading.set(true);
    this.getDocumentsUseCase.execute(filter)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (docs) => {
          this.documents.set(docs);
          this.isLoading.set(false);
        },
        error: () => this.isLoading.set(false)
      });
  }
}
```

#### Components (`components/`)
- Feature-specific reusable components
- Use `input()` and `output()` for I/O
- Can be shared within feature or moved to `shared/` if reusable
- Naming: `{ComponentName}Component`

## Dependency Flow

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│  (Components, Pages)                   │
│  Can import: Core, Data, Shared        │
└──────────────┬──────────────────────────┘
               │ depends on
               ▼
┌─────────────────────────────────────────┐
│            Core Layer                   │
│  (Entities, Repositories, Use Cases)    │
│  Can import: Shared only                │
│  NO imports from Data or Presentation   │
└──────────────┬──────────────────────────┘
               │ implemented by
               ▼
┌─────────────────────────────────────────┐
│            Data Layer                   │
│  (Repository Impl, Data Sources, DTOs)   │
│  Can import: Core, Shared               │
└─────────────────────────────────────────┘
```

## Feature Structure

Each feature follows this structure:

```
features/{feature-name}/
├── core/
│   ├── entities/
│   │   ├── {entity}.entity.ts
│   │   └── {filter}.entity.ts
│   ├── repositories/
│   │   └── {entity}.repository.ts
│   └── use-cases/
│       ├── get-{entity}.use-case.ts
│       ├── create-{entity}.use-case.ts
│       └── update-{entity}.use-case.ts
├── data/
│   ├── repositories/
│   │   └── {entity}.repository-impl.ts
│   ├── data-sources/
│   │   └── {entity}.data-sources.ts
│   ├── models/
│   │   └── {entity}.dto.ts
│   ├── mappers/
│   │   └── {entity}.mapper.ts
│   └── enums/
│       └── {name}.enum.ts
├── presentation/
│   ├── pages/
│   │   └── {page-name}/
│   │       ├── {page-name}.component.ts
│   │       ├── {page-name}.component.html
│   │       └── {page-name}.component.scss
│   └── components/
│       └── {component-name}/
│           ├── {component-name}.component.ts
│           ├── {component-name}.component.html
│           └── {component-name}.component.scss
├── {feature-name}.providers.ts
└── {feature-name}.routes.ts
```

## Dependency Injection

### Provider Pattern

Each feature exports providers in `{feature-name}.providers.ts`:

```typescript
import { DocumentRepository } from './core/repositories/document.repository';
import { DocumentRepositoryImpl } from './data/repositories/document.repository-impl';

export const documentsProviders = [
  {
    provide: DocumentRepository,
    useClass: DocumentRepositoryImpl,
  },
];
```

Providers are registered in `app.config.ts`:

```typescript
import { documentsProviders } from './features/documents/documents.providers';

export const appConfig: ApplicationConfig = {
  providers: [
    ...documentsProviders,
    // ... other providers
  ],
};
```

### Injection Pattern

Use `inject()` function instead of constructor injection:

```typescript
// ✅ Good
export class MyComponent {
  private service = inject(MyService);
}

// ❌ Bad
export class MyComponent {
  constructor(private service: MyService) {}
}
```

## Shared Code

Shared code lives in `src/app/shared/`:

- **Components**: Reusable UI components (`shared/components/`)
- **Services**: Shared business services (`shared/services/`)
- **Guards**: Route guards (`shared/guards/`)
- **Interceptors**: HTTP interceptors (`shared/interceptors/`)
- **Directives**: Custom directives (`shared/directive/`)
- **Pipes**: Custom pipes (`shared/pipes/`)
- **Utils**: Utility functions (`shared/utils/`)
- **Constants**: Application constants (`shared/constants/`)
- **Types**: Shared TypeScript types (`shared/types/`)
- **Layout**: Layout components (`shared/layout/`)

## Routing

### Feature Routes

Each feature defines routes in `{feature-name}.routes.ts`:

```typescript
import { Routes } from '@angular/router';

export default [
  {
    path: '',
    loadComponent: () => import('./presentation/pages/list/list.component'),
  },
  {
    path: ':id',
    loadComponent: () => import('./presentation/pages/detail/detail.component'),
  },
] as Routes;
```

### Main Routes

Feature routes are imported in `app.routes.ts`:

```typescript
{
  path: 'documents',
  canActivate: [authenticationGuard],
  component: SidebarLayoutComponent,
  loadChildren: () => import('./features/documents/documents.routes'),
}
```

## State Management

### Component State

Use Angular Signals for component state:

```typescript
documents = signal<DocumentEntity[]>([]);
isLoading = signal(false);
filter = signal<DocumentFiltersEntity>({...});

// Computed values
filteredDocuments = computed(() => {
  return this.documents().filter(/* ... */);
});
```

### Shared State

Use services with signals for shared state:

```typescript
@Injectable({ providedIn: 'root' })
export class DocumentStateService {
  private documents = signal<DocumentEntity[]>([]);
  
  getDocuments() {
    return this.documents.asReadonly();
  }
  
  setDocuments(docs: DocumentEntity[]) {
    this.documents.set(docs);
  }
}
```

## Error Handling

### Use Case Level

```typescript
execute(params: FilterEntity) {
  return this.repo.getDocuments(params).pipe(
    catchError(error => {
      // Log error
      // Transform to domain error
      return throwError(() => new DomainError(...));
    })
  );
}
```

### Component Level

```typescript
this.useCase.execute(params)
  .pipe(takeUntilDestroyed(this.destroyRef))
  .subscribe({
    next: (data) => {
      this.data.set(data);
    },
    error: (error) => {
      // Show error to user
      this.showError(error);
    }
  });
```

## Best Practices

1. **Layer Separation**: Core never imports from Data or Presentation
2. **Path Aliases**: Always use `@features/*`, `@shared/*`, `@app/*`
3. **Dependency Injection**: Use `inject()`, not constructors
4. **Reactive Patterns**: Use signals and RxJS observables
5. **Type Safety**: Define entities for all data structures
6. **Error Handling**: Handle errors at appropriate layers
7. **Testing**: Test use cases and repository implementations
8. **Documentation**: Document complex logic and patterns

## Reference Examples

- **Complete Feature**: `features/documents/` - Full implementation example
- **Use Case**: `features/documents/core/use-cases/get-documents.use-case.ts`
- **Repository**: `features/documents/core/repositories/document.repository.ts`
- **Repository Impl**: `features/documents/data/repositories/document.repository-impl.ts`
- **Page Component**: `features/documents/presentation/pages/internal-outgoing/`
- **Shared Component**: `shared/components/button/`
