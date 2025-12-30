# Budget App with Smart Bill Splitting

## Overview
A budgeting app that simplifies expense tracking and bill splitting through free-form natural language input (voice or text). Combines traditional budgeting features with intelligent IOU tracking, eliminating tedious form-filling while keeping you on top of your finances.

## Core Features

### Natural Language Input
- Free-form voice or text input for logging expenses/income
- Examples: "Just grabbed dinner with Sarah, was like 120 bucks, we're splitting it"
- Fallback to traditional form if parsing fails
- Smart verification when information is ambiguous

### Input Logic
- **Person mentioned**: Verify if expense should be split
- **No person mentioned**: Assume personal expense
- **Missing context**: Label as "Unknown [date]" and continue

### Budget Management
- Set budget limits per category (Dining, Transport, etc.)
- Set overall monthly spending limit
- Monthly budget reset
- Budget warnings displayed on home screen when approaching limits
- Only YOUR share of split expenses counts toward your budget

### Expense Categories
- Automatic categorization from natural language input
- Default to "Unknown" category if not specified
- User can override and customize categories
- App learns patterns over time (e.g., "Starbucks" → Dining)

### Bill Splitting
- Percentage slider for splits (defaults to 50%)
- Support for unequal splits per person
- Multi-person splits with custom amounts or percentages
- App prompts for split details when not specified
- Split portion doesn't count toward your budget until you pay your share

### IOU Tracking
- Automatic tracking of who owes whom
- Net balances calculated automatically
- Settlement via simple checkbox/confirmation
- Paybacks automatically adjust running balances
- People removed from balance list when balance reaches $0

### Cash Flow Analysis
- Cash Flow = Income - Expenses for selected period
- Shows if you're in surplus or deficit
- Time period filter: Day/Week/Month/Year/All Time
- Filter affects cash flow calculation only
- Helps track if you're spending more than you earn

### Income Handling
- Track regular income (salary, payments, etc.)
- Paybacks from others count as income
- Automatic cash flow balancing

## User Interface

### Home Screen Layout
```
[Time Period Selector: Day|Week|Month|Year|All Time]

Cash Flow: $500  (income - expenses for selected period)

Owed to You: $200  (always current total)
You Owe: $50       (always current total)

People:
- Sarah owes you $60
- Mike owes you $140
- You owe Jake $50

Budget (Current Month):
- Dining: $450/$500 (90%) ⚠️
- Transport: $120/$200 (60%)
- Overall: $1,200/$2,000 (60%)
```

**Time Period Filter Behavior:**
- Affects: Cash flow calculation only
- Does NOT affect: Owed balances, people balances, budget status (always current)

### Transaction History
- Separate tab for full transaction log
- Chronological listing of all activity
- Filter by person, date range, category

### Person Detail View
- Click any person's balance to see breakdown
- View individual transactions contributing to net balance
- See settlement history

## Key Differentiators

### Split Expense Budget Logic
When you pay $120 for dinner and split 50/50 with Sarah:
- **Cash Flow**: -$120 (you paid full amount)
- **Budget Impact**: -$60 (only your share counts)
- **IOU**: Sarah owes you $60
- **Result**: Temporary cash deficit until Sarah pays back, but budget only reflects what you consumed

This separates:
- **Cash position**: Do you have money available?
- **Spending behavior**: Are you staying within your budgets?
