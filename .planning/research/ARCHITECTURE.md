# Architecture Research

**Domain:** Multi-Group Budget Manager
**Researched:** 2026-01-19
**Confidence:** MEDIUM

## Standard Architecture

### System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Presentation Layer                       │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐        │
│  │  Web    │  │ Mobile  │  │  API    │  │  Admin  │        │
│  │  Client │  │  App    │  │ Client  │  │ Dashboard│        │
│  └────┬────┘  └────┬────┘  └────┬────┘  └────┬────┘        │
│       │            │            │            │              │
├───────┴────────────┴────────────┴────────────┴──────────────┤
│                     API Gateway                              │
├─────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────┐    │
│  │              Application Services                    │    │
│  │  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐   │    │
│  │  │  Auth   │ │ Budget  │ │  Sync   │ │ Split   │   │    │
│  │  │ Service │ │ Service │ │ Service │ │ Service │   │    │
│  │  └─────────┘ └─────────┘ └─────────┘ └─────────┘   │    │
│  └─────────────────────────────────────────────────────┘    │
├─────────────────────────────────────────────────────────────┤
│                       Data Layer                             │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    │
│  │   Main   │  │  Cache   │  │ Message  │  │  File    │    │
│  │ Database │  │ (Redis)  │  │  Queue   │  │ Storage  │    │
│  │(Postgres)│  │          │  │(Kafka)   │  │          │    │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘    │
└─────────────────────────────────────────────────────────────┘
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| Web Client | React/Vue SPA for desktop users | React/Next.js with TypeScript |
| Mobile App | Native mobile application | React Native or Flutter |
| API Gateway | Request routing, auth, rate limiting | Express.js or Fastify with middleware |
| Auth Service | User management, sessions, permissions | JWT + refresh tokens |
| Budget Service | Budget CRUD, calculations, analytics | Node.js service with business logic |
| Sync Service | Real-time updates, conflict resolution | WebSocket server + CRDTs |
| Split Service | Expense splitting, debt calculations | Microservice with complex algorithms |
| Main Database | Transaction data, user data, groups | PostgreSQL with ACID compliance |
| Cache | Session data, frequent queries | Redis for sub-100ms response |
| Message Queue | Async processing, event distribution | Apache Kafka or AWS SQS |

## Recommended Project Structure

```
src/
├── client/              # Frontend applications
│   ├── web/            # React web application
│   ├── mobile/         # React Native mobile app
│   └── shared/         # Shared UI components and utilities
├── services/           # Backend microservices
│   ├── auth/          # Authentication service
│   ├── budget/        # Budget management service
│   ├── sync/          # Real-time synchronization service
│   ├── split/         # Expense splitting service
│   └── notification/  # Push notification service
├── shared/            # Shared libraries
│   ├── types/         # TypeScript type definitions
│   ├── validation/    # Data validation schemas
│   └── utils/         # Common utilities
├── infrastructure/    # Infrastructure as code
│   ├── docker/        # Container configurations
│   ├── k8s/          # Kubernetes manifests
│   └── terraform/     # Cloud infrastructure
└── docs/             # Documentation
```

### Structure Rationale

- **client/:** Separated by platform but shares common components to reduce duplication
- **services/:** Microservices architecture for independent scaling and deployment
- **shared/:** Common code prevents drift between services and clients
- **infrastructure/:** Infrastructure as Code for reproducible deployments

## Architectural Patterns

### Pattern 1: Event-Driven Architecture

**What:** Services communicate through events rather than direct API calls
**When to use:** Multi-user scenarios requiring real-time updates
**Trade-offs:** More complex but enables loose coupling and scalability

**Example:**
```typescript
// Event publisher in Budget Service
await eventBus.publish({
  type: 'BUDGET_UPDATED',
  payload: { budgetId, userId, groupId, changes },
  timestamp: Date.now()
});

// Event subscriber in Sync Service
eventBus.subscribe('BUDGET_UPDATED', async (event) => {
  await syncService.broadcastToGroupMembers(event.payload);
});
```

### Pattern 2: CQRS (Command Query Responsibility Segregation)

**What:** Separate read and write operations for better performance
**When to use:** Complex financial calculations with high read/write ratios
**Trade-offs:** Increased complexity but better performance and scalability

**Example:**
```typescript
// Command side - write operations
class CreateBudgetCommand {
  execute(command: CreateBudgetRequest): Promise<void>
}

// Query side - read operations
class BudgetQueryService {
  getBudgetSummary(userId: string): Promise<BudgetSummary>
}
```

### Pattern 3: Saga Pattern

**What:** Manage distributed transactions across multiple services
**When to use:** Multi-step operations like expense splitting across groups
**Trade-offs:** Complex but provides consistency without distributed locks

**Example:**
```typescript
// Saga orchestrator for expense splitting
class ExpenseSplitSaga {
  async execute(expenseId: string) {
    const steps = [
      () => this.validateExpense(expenseId),
      () => this.calculateSplits(expenseId),
      () => this.updateBudgets(expenseId),
      () => this.notifyMembers(expenseId)
    ];

    return await this.runSaga(steps);
  }
}
```

## Data Flow

### Request Flow

```
[User Action]
    ↓
[Client] → [API Gateway] → [Service] → [Database]
    ↓              ↓           ↓            ↓
[UI Update] ← [Response] ← [Business Logic] ← [Query]
```

### Real-Time Sync Flow

```
[User A Updates Budget]
    ↓
[Budget Service] → [Event Bus] → [Sync Service]
    ↓                               ↓
[Database Update]              [WebSocket Broadcast]
                                    ↓
                            [User B Receives Update]
```

### Key Data Flows

1. **Budget Update Flow:** User modifies budget → Service validates → Database saves → Event published → Other users notified
2. **Expense Split Flow:** Expense created → Split service calculates shares → Multiple budget services updated → Balance recalculated
3. **Conflict Resolution:** Concurrent edits detected → Last-writer-wins or CRDT merge → Resolved state broadcast → UI updated

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| 0-1k users | Monolithic architecture with PostgreSQL is sufficient |
| 1k-100k users | Introduce caching (Redis), separate read replicas, optimize queries |
| 100k+ users | Microservices, horizontal scaling, event sourcing, CQRS |

### Scaling Priorities

1. **First bottleneck:** Database queries become slow - add caching layer and query optimization
2. **Second bottleneck:** Real-time sync overwhelms server - implement connection pooling and message queuing

## Anti-Patterns

### Anti-Pattern 1: Shared Database Across Services

**What people do:** All microservices share the same database schema
**Why it's wrong:** Creates tight coupling, prevents independent scaling, causes deployment dependencies
**Do this instead:** Each service owns its data, communicate through APIs or events

### Anti-Pattern 2: Synchronous Processing for Expense Splits

**What people do:** Process all split calculations synchronously during expense creation
**Why it's wrong:** Slow response times, poor user experience, system becomes unresponsive
**Do this instead:** Queue split calculations asynchronously, provide immediate feedback, process in background

### Anti-Pattern 3: Client-Side Financial Calculations

**What people do:** Calculate balances, splits, and totals in the frontend
**Why it's wrong:** Security vulnerability, data inconsistency, audit trail problems
**Do this instead:** All financial logic on server-side, client only displays computed values

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| Bank APIs (Plaid) | REST API with OAuth | Rate limits, requires secure token storage |
| Push Notifications | REST API to FCM/APNS | Batch notifications for performance |
| Email Service | REST API to SendGrid | Template-based with tracking |
| Identity Provider | OAuth 2.0/OIDC | Social login integration |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| Client ↔ API Gateway | HTTPS/WebSocket | Authentication, rate limiting |
| Services ↔ Services | gRPC/HTTP + Events | Prefer async events for loose coupling |
| Services ↔ Database | Connection pooling | Use read replicas for queries |
| Sync Service ↔ Clients | WebSocket | Real-time updates, heartbeat monitoring |

## Sources

- [Building a Fintech App in 2025: Best Tech Stacks and Architecture Choices - DEV Community](https://dev.to/lucas_wade_0596/building-a-fintech-app-in-2025-best-tech-stacks-and-architecture-choices-4n85)
- [Fintech App Architecture Guide - Principles, Challenges, & Types](https://www.nimbleappgenie.com/blogs/fintech-app-architecture/)
- [Conflict resolution strategies in Data Synchronization | by Mobterest Studio](https://mobterest.medium.com/conflict-resolution-strategies-in-data-synchronization-2a10be5b82bc)
- [Real-Time Data Synchronization in Mobile Apps | Zetaton](https://www.zetaton.com/blogs/real-time-data-synchronization-in-mobile-apps)
- [Expenses Sharing App Development | Budget Sharing App Solutions](https://www.suffescom.com/product/expense-sharing-app-development)

---
*Architecture research for: Multi-Group Budget Manager*
*Researched: 2026-01-19*