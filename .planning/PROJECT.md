# WealthGrow - Multi-Group Budget Manager

## What This Is

A budgeting application that seamlessly handles personal budgets alongside multiple group budgets for expense splitting and shared financial goals. Users maintain their individual budget while participating in parallel groups (household, friends, work teams) with automatic expense flow and accurate balance tracking.

## Core Value

Accurate budget, expense, and income tracking across personal and group contexts without requiring users to switch between separate applications or manually reconcile balances.

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Personal budget creation and management with categories
- [ ] Income and expense tracking with accurate calculations
- [ ] Multiple group membership (parallel groups: household, friends, work teams)
- [ ] Group expense splitting with auto-deduction from personal budget
- [ ] Group balance tracking (who owes whom)
- [ ] Nested group budgets (shared budget pools within groups)
- [ ] Single-user budget functionality as baseline
- [ ] Real-time balance updates and synchronization

### Out of Scope

- Smart categorization — defer to focus on core accuracy
- Advanced reporting and analytics — keep simple for v1
- Mobile app — web-first approach
- Bank integrations — manual entry for v1
- Multi-currency support — single currency to start

## Context

**Existing codebase**: Vite + React + Firebase project already initialized with basic authentication structure and type definitions for budgets, transactions, and people with expense splitting capabilities.

**User experience priority**: Seamless flow between personal and group contexts without context switching between different applications or views.

**Technical foundation**: Firebase provides real-time synchronization needed for multi-user group expense tracking and balance updates.

## Constraints

- **Tech stack**: Vite + React + Firebase (already established)
- **Timeline**: 3 weeks to hosted, running application
- **Budget**: Self-funded project, minimize external service costs
- **Performance**: Real-time synchronization required for group balance accuracy
- **Security**: Multi-user data access patterns need proper Firebase security rules

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Auto-deduct group expenses from personal budget | Creates seamless flow user wants, avoids manual reconciliation | — Pending |
| Firebase for backend | Real-time sync essential for multi-user balance tracking | — Pending |
| Web-first approach | Faster development timeline, cross-platform compatibility | — Pending |

---
*Last updated: 2026-01-19 after initialization*