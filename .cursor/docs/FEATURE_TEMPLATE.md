# Feature Creation Guide

This guide walks you through creating a new feature following the project's Clean Architecture pattern.

## Step-by-Step Process

### Step 1: Create Feature Directory Structure

Create the base directory structure:

```bash
mkdir -p src/app/features/{feature-name}/{core,data,presentation}
mkdir -p src/app/features/{feature-name}/core/{entities,repositories,use-cases}
mkdir -p src/app/features/{feature-name}/data/{repositories,data-sources,models,mappers,enums}
mkdir -p src/app/features/{feature-name}/presentation/{pages,components}
```

**Example for "notifications" feature:**
```bash
mkdir -p src/app/features/notifications/{core,data,presentation}
mkdir -p src/app/features/notifications/core/{entities,repositories,use-cases}
mkdir -p src/app/features/notifications/data/{repositories,data-sources,models,mappers,enums}
mkdir -p src/app/features/notifications/presentation/{pages,components}
```

### Step 2: Define Core Entities

Create entity interfaces in `core/entities/`:

**File**: `core/entities/{entity-name}.entity.ts`

```typescript
export interface {EntityName}Entity {
  id: string;
  // ... other properties
}

export interface {EntityName}FiltersEntity {
  page: number;
  count: number;
  filter?: {
    // ... filter properties
  };
}

export interface Create{EntityName}Entity {
  // ... creation properties
}

export interface Update{EntityName}Entity {
  id: string;
  // ... update properties
}
```

**Example**: `core/entities/notification.entity.ts`

```typescript
export interface NotificationEntity {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  isRead: boolean;
  createdAt: Date;
  userId: string;
}

export interface NotificationFiltersEntity {
  page: number;
  count: number;
  filter?: {
    isRead?: boolean;
    type?: NotificationEntity['type'];
  };
}
```

### Step 3: Create Repository Interface

Create abstract repository in `core/repositories/`:

**File**: `core/repositories/{entity}.repository.ts`

```typescript
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { {EntityName}Entity } from '../entities/{entity-name}.entity';
import { {EntityName}FiltersEntity } from '../entities/{entity-name}.entity';
import { Create{EntityName}Entity } from '../entities/{entity-name}.entity';

@Injectable({ providedIn: 'root' })
export abstract class {EntityName}Repository {
  abstract get{EntityName}s(
    filter: {EntityName}FiltersEntity
  ): Observable<Page<{EntityName}Entity[]>>;
  
  abstract get{EntityName}(id: string): Observable<{EntityName}Entity>;
  
  abstract create{EntityName}(
    {entity}: Create{EntityName}Entity
  ): Observable<string>;
  
  abstract update{EntityName}(
    {entity}: Update{EntityName}Entity
  ): Observable<{ value: string }>;
  
  abstract delete{EntityName}(id: string): Observable<string>;
}
```

**Example**: `core/repositories/notification.repository.ts`

```typescript
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { NotificationEntity, NotificationFiltersEntity } from '../entities/notification.entity';

@Injectable({ providedIn: 'root' })
export abstract class NotificationRepository {
  abstract getNotifications(
    filter: NotificationFiltersEntity
  ): Observable<Page<NotificationEntity[]>>;
  
  abstract getNotification(id: string): Observable<NotificationEntity>;
  
  abstract markAsRead(id: string): Observable<string>;
  
  abstract markAllAsRead(): Observable<string>;
}
```

### Step 4: Create Use Cases

Create use cases in `core/use-cases/`:

**File**: `core/use-cases/get-{entity}s.use-case.ts`

```typescript
import { inject, Injectable } from '@angular/core';

import { {EntityName}FiltersEntity } from '../entities/{entity-name}.entity';
import { {EntityName}Repository } from '../repositories/{entity}.repository';

@Injectable({ providedIn: 'root' })
export class Get{EntityName}sUseCase {
  repo = inject({EntityName}Repository);
  
  execute(filter: {EntityName}FiltersEntity) {
    return this.repo.get{EntityName}s(filter);
  }
}
```

**Example**: `core/use-cases/get-notifications.use-case.ts`

```typescript
import { inject, Injectable } from '@angular/core';

import { NotificationFiltersEntity } from '../entities/notification.entity';
import { NotificationRepository } from '../repositories/notification.repository';

@Injectable({ providedIn: 'root' })
export class GetNotificationsUseCase {
  repo = inject(NotificationRepository);
  
  execute(filter: NotificationFiltersEntity) {
    return this.repo.getNotifications(filter);
  }
}
```

Create additional use cases as needed:
- `create-{entity}.use-case.ts`
- `update-{entity}.use-case.ts`
- `delete-{entity}.use-case.ts`

### Step 5: Create DTOs

Create DTOs in `data/models/`:

**File**: `data/models/{entity}.dto.ts`

```typescript
export interface {EntityName}Dto {
  id: string;
  // ... API response structure
}

export interface Create{EntityName}Dto {
  // ... API request structure
}
```

**Example**: `data/models/notification.dto.ts`

```typescript
export interface NotificationDto {
  id: string;
  title: string;
  message: string;
  type: string;
  is_read: boolean;
  created_at: string;
  user_id: string;
}
```

### Step 6: Create Mapper

Create mapper in `data/mappers/`:

**File**: `data/mappers/{entity}.mapper.ts`

```typescript
import { {EntityName}Entity } from '@features/{feature-name}/core/entities/{entity-name}.entity';
import { {EntityName}Dto } from '../models/{entity}.dto';

export class {EntityName}Mapper {
  static toEntity(dto: {EntityName}Dto): {EntityName}Entity {
    return {
      id: dto.id,
      // ... map properties
    };
  }
  
  static toEntityList(dtos: {EntityName}Dto[]): {EntityName}Entity[] {
    return dtos.map(dto => this.toEntity(dto));
  }
}
```

**Example**: `data/mappers/notification.mapper.ts`

```typescript
import { NotificationEntity } from '@features/notifications/core/entities/notification.entity';
import { NotificationDto } from '../models/notification.dto';

export class NotificationMapper {
  static toEntity(dto: NotificationDto): NotificationEntity {
    return {
      id: dto.id,
      title: dto.title,
      message: dto.message,
      type: dto.type as NotificationEntity['type'],
      isRead: dto.is_read,
      createdAt: new Date(dto.created_at),
      userId: dto.user_id,
    };
  }
  
  static toEntityList(dtos: NotificationDto[]): NotificationEntity[] {
    return dtos.map(dto => this.toEntity(dto));
  }
}
```

### Step 7: Create Data Source

Create data source in `data/data-sources/`:

**File**: `data/data-sources/{entity}.data-sources.ts`

```typescript
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '@env/environment';
import { {EntityName}Dto } from '../models/{entity}.dto';
import { {EntityName}FiltersDto } from '../models/{entity}.dto';

@Injectable({ providedIn: 'root' })
export class Remote{EntityName}DataSource {
  private http = inject(HttpClient);
  private baseUrl = `${environment.baseUrl}/api/{resource}`;
  
  get{EntityName}s(filter: {EntityName}FiltersDto): Observable<ApiResponse<Page<{EntityName}Dto[]>>> {
    return this.http.post<ApiResponse<Page<{EntityName}Dto[]>>>(
      `${this.baseUrl}/search`,
      filter
    );
  }
  
  get{EntityName}(id: string): Observable<ApiResponse<{EntityName}Dto>> {
    return this.http.get<ApiResponse<{EntityName}Dto>>(
      `${this.baseUrl}/${id}`
    );
  }
  
  create{EntityName}({entity}: Create{EntityName}Dto): Observable<ApiResponse<string>> {
    return this.http.post<ApiResponse<string>>(
      this.baseUrl,
      {entity}
    );
  }
}
```

**Example**: `data/data-sources/notification.data-sources.ts`

```typescript
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '@env/environment';
import { NotificationDto } from '../models/notification.dto';

@Injectable({ providedIn: 'root' })
export class RemoteNotificationDataSource {
  private http = inject(HttpClient);
  private baseUrl = `${environment.baseUrl}/api/notifications`;
  
  getNotifications(filter: any): Observable<ApiResponse<Page<NotificationDto[]>>> {
    return this.http.post<ApiResponse<Page<NotificationDto[]>>>(
      `${this.baseUrl}/search`,
      filter
    );
  }
  
  markAsRead(id: string): Observable<ApiResponse<string>> {
    return this.http.put<ApiResponse<string>>(
      `${this.baseUrl}/${id}/read`,
      {}
    );
  }
}
```

### Step 8: Implement Repository

Create repository implementation in `data/repositories/`:

**File**: `data/repositories/{entity}.repository-impl.ts`

```typescript
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { {EntityName}Entity, {EntityName}FiltersEntity } from '@features/{feature-name}/core/entities/{entity-name}.entity';
import { {EntityName}Repository } from '@features/{feature-name}/core/repositories/{entity}.repository';
import { Remote{EntityName}DataSource } from '../data-sources/{entity}.data-sources';
import { {EntityName}Mapper } from '../mappers/{entity}.mapper';

@Injectable()
export class {EntityName}RepositoryImpl implements {EntityName}Repository {
  private dataSource = inject(Remote{EntityName}DataSource);
  
  get{EntityName}s(filter: {EntityName}FiltersEntity): Observable<Page<{EntityName}Entity[]>> {
    return this.dataSource.get{EntityName}s(filter).pipe(
      map((response: ApiResponse<Page<{EntityName}Dto[]>>) => {
        return {
          ...response.result!,
          data: {EntityName}Mapper.toEntityList(response.result!.data)
        };
      })
    );
  }
  
  // ... implement other methods
}
```

**Example**: `data/repositories/notification.repository-impl.ts`

```typescript
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

import { NotificationEntity, NotificationFiltersEntity } from '@features/notifications/core/entities/notification.entity';
import { NotificationRepository } from '@features/notifications/core/repositories/notification.repository';
import { RemoteNotificationDataSource } from '../data-sources/notification.data-sources';
import { NotificationMapper } from '../mappers/notification.mapper';

@Injectable()
export class NotificationRepositoryImpl implements NotificationRepository {
  private dataSource = inject(RemoteNotificationDataSource);
  
  getNotifications(filter: NotificationFiltersEntity): Observable<Page<NotificationEntity[]>> {
    return this.dataSource.getNotifications(filter).pipe(
      map((response: ApiResponse<Page<NotificationDto[]>>) => {
        return {
          ...response.result!,
          data: NotificationMapper.toEntityList(response.result!.data)
        };
      })
    );
  }
  
  getNotification(id: string): Observable<NotificationEntity> {
    return this.dataSource.getNotification(id).pipe(
      map((response: ApiResponse<NotificationDto>) => 
        NotificationMapper.toEntity(response.result!)
      )
    );
  }
  
  markAsRead(id: string): Observable<string> {
    return this.dataSource.markAsRead(id).pipe(
      map((response: ApiResponse<string>) => response.result!)
    );
  }
  
  markAllAsRead(): Observable<string> {
    return this.dataSource.markAllAsRead().pipe(
      map((response: ApiResponse<string>) => response.result!)
    );
  }
}
```

### Step 9: Create Providers

Create providers file in feature root:

**File**: `{feature-name}.providers.ts`

```typescript
import { {EntityName}Repository } from './core/repositories/{entity}.repository';
import { {EntityName}RepositoryImpl } from './data/repositories/{entity}.repository-impl';

export const {featureName}Providers = [
  {
    provide: {EntityName}Repository,
    useClass: {EntityName}RepositoryImpl,
  },
];
```

**Example**: `notifications.providers.ts`

```typescript
import { NotificationRepository } from './core/repositories/notification.repository';
import { NotificationRepositoryImpl } from './data/repositories/notification.repository-impl';

export const notificationsProviders = [
  {
    provide: NotificationRepository,
    useClass: NotificationRepositoryImpl,
  },
];
```

### Step 10: Register Providers

Add providers to `app.config.ts`:

```typescript
import { notificationsProviders } from './features/notifications/notifications.providers';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... existing providers
    ...notificationsProviders,
  ],
};
```

### Step 11: Create Routes

Create routes file in feature root:

**File**: `{feature-name}.routes.ts`

```typescript
import { Routes } from '@angular/router';

export default [
  {
    path: '',
    loadComponent: () => import('./presentation/pages/{page-name}/{page-name}.component'),
  },
  {
    path: ':id',
    loadComponent: () => import('./presentation/pages/{page-detail}/{page-detail}.component'),
  },
] as Routes;
```

**Example**: `notifications.routes.ts`

```typescript
import { Routes } from '@angular/router';

export default [
  {
    path: '',
    loadComponent: () => import('./presentation/pages/notification-list/notification-list.component'),
  },
] as Routes;
```

### Step 12: Register Routes

Add routes to `app.routes.ts`:

```typescript
{
  path: 'notifications',
  canActivate: [authenticationGuard],
  component: SidebarLayoutComponent,
  loadChildren: () => import('./features/notifications/notifications.routes'),
}
```

### Step 13: Create Page Components

Create page components in `presentation/pages/`:

**File**: `presentation/pages/{page-name}/{page-name}.component.ts`

```typescript
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { {EntityName}Entity } from '@features/{feature-name}/core/entities/{entity-name}.entity';
import { Get{EntityName}sUseCase } from '@features/{feature-name}/core/use-cases/get-{entity}s.use-case';
import { ButtonComponent } from '@shared/components/button/button.component';

@Component({
  selector: 'app-{page-name}',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './{page-name}.component.html',
  styleUrl: './{page-name}.component.scss'
})
export default class {PageName}Component implements OnInit {
  private destroyRef = inject(DestroyRef);
  private get{EntityName}sUseCase = inject(Get{EntityName}sUseCase);
  
  {entity}s = signal<Page<{EntityName}Entity[]>>({
    count: 0,
    page: 0,
    totalPages: 0,
    totalCount: 0,
    data: [],
  });
  isLoading = signal(false);
  
  readonly PAGINATION_DATA = signal<{EntityName}FiltersEntity>({
    page: 1,
    count: 10,
    filter: {},
  });
  
  ngOnInit(): void {
    this.load{EntityName}s();
  }
  
  load{EntityName}s(): void {
    this.isLoading.set(true);
    this.get{EntityName}sUseCase
      .execute(this.PAGINATION_DATA())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: ({entity}s) => {
          this.{entity}s.set({entity}s);
          this.isLoading.set(false);
        },
        error: () => {
          this.isLoading.set(false);
        },
      });
  }
  
  onPageChange(page: number): void {
    this.PAGINATION_DATA.update((current) => ({
      ...current,
      page,
    }));
    this.load{EntityName}s();
  }
}
```

### Step 14: Create Component Templates

Create HTML template:

**File**: `presentation/pages/{page-name}/{page-name}.component.html`

```html
<div class="container">
  @if (isLoading()) {
    <app-spinner />
  } @else {
    <div class="content">
      <!-- Component content -->
    </div>
  }
</div>
```

### Step 15: Create Component Styles

Create SCSS file:

**File**: `presentation/pages/{page-name}/{page-name}.component.scss`

```scss
.container {
  padding: 1rem;
}

.content {
  // Styles here
}
```

## Checklist

- [ ] Feature directory structure created
- [ ] Core entities defined
- [ ] Repository interface created
- [ ] Use cases implemented
- [ ] DTOs defined
- [ ] Mapper created
- [ ] Data source implemented
- [ ] Repository implementation created
- [ ] Providers file created and registered
- [ ] Routes file created and registered
- [ ] Page components created
- [ ] Component templates created
- [ ] Component styles created
- [ ] All imports use path aliases
- [ ] Code follows naming conventions
- [ ] Error handling implemented
- [ ] Loading states implemented

## Reference Examples

- **Complete Feature**: `features/documents/` - Full implementation
- **Simple Feature**: `features/notifications/` - Simpler example
- **Use Case**: `features/documents/core/use-cases/get-documents.use-case.ts`
- **Repository**: `features/documents/core/repositories/document.repository.ts`
- **Page Component**: `features/documents/presentation/pages/internal-outgoing/`
