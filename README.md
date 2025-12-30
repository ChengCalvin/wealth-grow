# Wealth Grow - Budget App

A budgeting app that simplifies expense tracking and bill splitting.

## Tech Stack

- **Frontend**: Vite + React + TypeScript
- **Styling**: SCSS (custom, no UI frameworks)
- **Backend**: Firebase (Auth, Firestore, Hosting)
- **State Management**: React Context API

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Firebase Configuration

1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication (Email/Password and Google Sign-in)
3. Create a Firestore database
4. Copy your Firebase config
5. Create a `.env.local` file in the root directory:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 3. Firestore Security Rules

In your Firebase Console, set up the following Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /transactions/{transactionId} {
      allow read, write: if request.auth != null &&
                            resource.data.userId == request.auth.uid;
    }
    match /people/{personId} {
      allow read, write: if request.auth != null &&
                            resource.data.userId == request.auth.uid;
    }
    match /budgets/{budgetId} {
      allow read, write: if request.auth != null &&
                            resource.data.userId == request.auth.uid;
    }
  }
}
```

### 4. Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── auth/          # Login, Register, ProtectedRoute
│   ├── dashboard/     # Dashboard (placeholder)
│   ├── transactions/  # Transaction management (coming soon)
│   ├── people/        # People balances (coming soon)
│   ├── settings/      # Settings (coming soon)
│   └── common/        # Reusable components (coming soon)
├── contexts/          # AuthContext for authentication
├── hooks/             # Custom hooks (coming soon)
├── services/
│   └── firebase/      # Firebase services (auth, transactions, people, budgets)
├── types/             # TypeScript interfaces
├── utils/             # Utility functions (coming soon)
├── styles/            # SCSS files (variables, mixins, global styles)
├── App.tsx
└── main.tsx
```

## Current Status

**Phase 1 Complete ✅**
- Project initialization
- Firebase configuration
- Authentication (Email/Password + Google)
- Protected routing
- Basic dashboard placeholder

**Next Steps (Phase 2)**
- Add Transaction form
- Split modal with $ slider
- Transaction list view
- Edit/Delete functionality with recalculation

## Guidelines

See [AGENT.md](./AGENT.md) for development guidelines and coding standards.
See [FEATURE.md](./FEATURE.md) for complete feature specifications.
