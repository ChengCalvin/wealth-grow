# Agent Coding Rules

## Project Context
**Tech Stack:** Vite + React + TypeScript + SCSS + Firebase
**MVP Scope:** Manual expense tracking, 1-on-1 bill splitting, IOU tracking, budget management

## Hard Rules - Always Follow

### TypeScript
- Strict mode enabled - no `any` types
- Define interfaces for all props, state, and data models
- Export reusable types from `types/` folder

### Styling
- **SCSS only** - no Tailwind, Material-UI, or any CSS framework
- Use BEM naming: `.block__element--modifier`
- Keep styles scoped to components (one `.scss` per component)
- Component root class = component name in kebab-case

### Firebase
- **Never call Firebase directly from components**
- All Firestore operations go through service functions in `services/firebase/`
- Always filter queries by `userId` for security
- Unsubscribe from listeners on unmount

### Component Structure
- Group files by feature/domain, not by type
- Keep component + styles together in same folder
- Use `React.FC<PropsInterface>` pattern
- Props interface must be defined above component

### File Naming
- Components: `PascalCase.tsx`
- Services/Utils: `camelCase.ts`
- Styles: `kebab-case.scss`
- Types: `PascalCase.ts`

## Design Principles

### OOP Concepts (Applied to React/TypeScript)
- **Encapsulation**: Keep related data and behavior together (services, utility classes)
- **Abstraction**: Hide implementation details behind clear interfaces
- **Single Responsibility**: Each module/component does ONE thing well
- **Composition over Inheritance**: Compose components and utilities, avoid deep hierarchies

### SOLID Principles

**S - Single Responsibility Principle**
- Each component has ONE clear purpose
- Each service function handles ONE operation
- Each utility function does ONE calculation
- Example: `TransactionForm` handles form, `TransactionService` handles Firebase, `calculateCashFlow` does calculation

**O - Open/Closed Principle**
- Components open for extension via props, closed for modification
- Use composition and props for variations, not editing existing code
- Example: `<Button variant="primary">` instead of creating `<PrimaryButton>`

**L - Liskov Substitution Principle**
- Interfaces must be honored by all implementations
- Service functions must match their type signatures exactly
- Components must handle all possible prop combinations

**I - Interface Segregation Principle**
- Keep interfaces small and focused
- Don't force components to accept props they don't use
- Split large interfaces into smaller, specific ones
- Example: `PersonBalance` interface separate from `Transaction` interface

**D - Dependency Inversion Principle**
- Components depend on service interfaces, not concrete implementations
- Use dependency injection via props/context
- Services can be mocked for testing
- Example: Pass Firebase service functions via context, not import directly

### DRY (Don't Repeat Yourself)

**When to extract reusable code:**
- Logic repeated 3+ times → extract to utility function
- UI pattern repeated 2+ times → extract to component
- Calculation logic → extract to `utils/` with tests
- Firebase operations → extract to service functions

**When NOT to extract:**
- Used only once or twice
- Creates unnecessary abstraction
- Makes code harder to read

**Examples:**
```typescript
// ✅ GOOD - Reusable utility
export const calculateCashFlow = (transactions: Transaction[], period: TimePeriod) => {
  // Used across multiple components
};

// ✅ GOOD - Reusable component
export const Button: React.FC<ButtonProps> = ({ children, variant, onClick }) => {
  // Used across the app
};

// ❌ BAD - Premature abstraction
const formatDate = (date: Date) => date.toISOString();
// Only used once, just inline it
```

## Implementation Constraints

### Keep It Simple
- Build exactly what's needed - no over-engineering
- No helper functions for one-off operations
- No abstractions unless used 3+ times
- No premature optimization

### State Management
- Local state: `useState`
- Shared state: React Context only
- Source of truth: Firebase
- No Redux/Zustand

### Validation
- Validate all user input before saving
- Show clear error messages
- Handle loading and error states
- Default values for optional fields

## MVP Scope Boundaries

### IN SCOPE
- Manual transaction forms (expense/income/payback)
- 1-on-1 bill splitting only
- User-created categories
- Cash flow by time period
- Budget tracking and warnings
- Edit/delete transactions with recalculation

### OUT OF SCOPE - Do Not Build
- Natural language input (LLM)
- Voice input
- Multi-person splits (3+ people)
- Auto-categorization
- Pattern learning
- Mobile apps
- Notifications

## Data Model

### Transaction
```typescript
{
  id: string;
  userId: string;
  date: Date;
  amount: number;        // Total paid
  myShare: number;       // Your portion for budget
  category: string;
  description: string;
  type: 'expense' | 'income' | 'payback';
  splitWith?: {
    personId: string;
    personName: string;
    amount: number;      // Amount they owe
    isPaid: boolean;
  };
}
```

### Calculation Rules
- **Cash Flow**: Income (+) / Expenses (-) / Paybacks (+), filtered by time period
- **Budget**: Only `myShare` counts, not full split amount
- **IOU Balance**: Positive = they owe you, Negative = you owe them
- **On Edit/Delete**: Recalculate affected balances, budgets, cash flow

## Critical Behaviors

### Split Flow
1. User enters expense
2. If split: show modal with $ slider (default 50% of total)
3. Create transaction + update person balance atomically
4. Only `myShare` affects budget

### Edit/Delete Transactions
- Must recalculate:
  - Affected person's balance
  - Budget spent for category
  - Cash flow for time periods
- Use Firestore batch writes for atomic updates

### Error Handling
- Translate Firebase errors to user-friendly messages
- Always show loading states for async operations
- Allow retry on failures

## Common Mistakes to Avoid

❌ **Never:**
- Use UI libraries or CSS frameworks
- Call Firebase directly from components
- Use `any` type in TypeScript
- Forget to unsubscribe from Firestore listeners
- Build features outside MVP scope
- Create abstractions for one-time use
- Skip form validation

✅ **Always:**
- Use service layer for Firebase
- Define TypeScript interfaces
- Handle loading/error states
- Keep calculations in utility functions
- Test edit/delete flows
- Keep components under 150 lines
- Make styles component-scoped

---

**When in doubt:** Ask the user before adding features or complexity.
