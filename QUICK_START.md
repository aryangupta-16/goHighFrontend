# API Integration - Quick Start Guide

## ✅ Setup Complete

All API integration components have been successfully implemented:
- ✓ API Client with interceptors
- ✓ 6 Service modules (35+ endpoints)
- ✓ Zustand stores (auth + UI)
- ✓ React Query hooks for all domains
- ✓ QueryProvider integrated in layout
- ✓ Environment configuration

## 🚀 Getting Started

### 1. Start Backend API
Make sure your NestJS backend is running on `http://localhost:3001`:
```bash
cd ../gokredo-backend  # or wherever your backend is
npm run start:dev
```

### 2. Start Frontend
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 3. Environment Variables
The `.env.local` file is already configured:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 📦 What's Included

### API Services (`app/lib/api/services/`)
All services are ready to use:
```typescript
import { 
  authService,
  operatorService,
  trekService,
  offeringService,
  bookingService,
  reviewService 
} from '@/app/lib/api/services';
```

### React Query Hooks (`app/lib/hooks/`)
```typescript
// Auth
import { useSignin, useSignup, useAuth, useLogout } from '@/app/lib/hooks';

// Treks
import { useTreks, useTrek } from '@/app/lib/hooks';

// Operators
import { useOperators, useOperator, useOperatorDashboard } from '@/app/lib/hooks';

// Offerings
import { useOfferings, useMyOfferings, useCreateOffering } from '@/app/lib/hooks';

// Bookings
import { useMyBookings, useCreateBooking } from '@/app/lib/hooks';

// Reviews
import { useReviewsByTrek, useCreateReview } from '@/app/lib/hooks';
```

### Zustand Stores (`app/lib/store/`)
```typescript
import { useAuthStore, useUIStore } from '@/app/lib/store';

// In components
const { user, isAuthenticated } = useAuthStore();
const { addToast, setLoading } = useUIStore();
```

## 🎯 Next Steps - Integration

### Step 1: Update Login Page
Replace the login page with API calls:

**File**: [app/auth/login/page.tsx](app/auth/login/page.tsx)
```typescript
import { useSignin } from '@/app/lib/hooks';

function LoginPage() {
  const { mutate: signin, isPending } = useSignin();
  
  const handleSubmit = (data: { email: string; password: string }) => {
    signin(data); // Auto-redirects on success
  };
  
  return <form>...</form>;
}
```

### Step 2: Update Trek Pages
Replace mock data with API calls:

**File**: [app/treks/page.tsx](app/treks/page.tsx)
```typescript
import { useTreks } from '@/app/lib/hooks';

function TreksPage() {
  const { data: treks, isLoading } = useTreks();
  
  if (isLoading) return <div>Loading...</div>;
  
  return <div>{treks?.map(trek => ...)}</div>;
}
```

**File**: [app/treks/[id]/page.tsx](app/treks/[id]/page.tsx)
```typescript
import { useTrek, useOfferingsByTrek } from '@/app/lib/hooks';

function TrekDetailPage({ params }: { params: { id: string } }) {
  const { data: trek } = useTrek(params.id);
  const { data: offerings } = useOfferingsByTrek(params.id);
  
  return <div>...</div>;
}
```

### Step 3: Update Operator Dashboard
**File**: [app/operator/dashboard/page.tsx](app/operator/dashboard/page.tsx)
```typescript
import { useOperatorDashboard, useOperatorBookings } from '@/app/lib/hooks';

function OperatorDashboard() {
  const { data: stats } = useOperatorDashboard();
  const { data: bookings } = useOperatorBookings();
  
  return <div>...</div>;
}
```

### Step 4: Protect Routes
Add authentication checks to protected pages:
```typescript
'use client';
import { useAuth } from '@/app/lib/hooks';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

function ProtectedPage() {
  const { isAuthenticated, user } = useAuth();
  const router = useRouter();
  
  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/auth/login');
    }
  }, [isAuthenticated, router]);
  
  if (!isAuthenticated) return null;
  
  return <div>Protected content</div>;
}
```

## 📚 Reference Documentation

- **Complete Documentation**: [API_INTEGRATION_COMPLETE.md](API_INTEGRATION_COMPLETE.md)
- **Usage Examples**: [USAGE_EXAMPLES.md](USAGE_EXAMPLES.md)
- **API Integration Plan**: [API_INTEGRATION_PLAN.md](API_INTEGRATION_PLAN.md)
- **Codebase Context**: [CODEBASE_CONTEXT.md](CODEBASE_CONTEXT.md)

## 🔑 Key Features

### Automatic Authentication
- Token stored in localStorage (via Zustand persist)
- Auto-injected into all API requests
- Auto-redirect on 401/403 errors
- Role-based navigation after login

### Smart Cache Management
- Queries cached for 1 minute
- Auto-invalidation on mutations
- Manual refetch available
- Background refetching disabled

### Error Handling
- Centralized error handling in API client
- User-friendly error messages
- Automatic logout on auth errors
- Toast notifications ready (via UI store)

### Type Safety
- All endpoints properly typed
- Request/response DTOs
- TypeScript autocomplete works everywhere

## 🛠 Common Patterns

### Fetching Data
```typescript
const { data, isLoading, error, refetch } = useTreks();
```

### Mutations
```typescript
const { mutate, isPending, isSuccess } = useCreateOffering();

mutate(data, {
  onSuccess: (result) => {
    // Handle success
  },
  onError: (error) => {
    // Handle error
  }
});
```

### Conditional Fetching
```typescript
const { data } = useTrek(id); // Only fetches if id exists
```

### Show Toasts
```typescript
const addToast = useUIStore((state) => state.addToast);

addToast({
  id: Date.now().toString(),
  message: 'Success!',
  type: 'success',
});
```

## 🐛 Troubleshooting

### Backend Connection Issues
1. Ensure backend is running on `http://localhost:3001`
2. Check `.env.local` has correct `NEXT_PUBLIC_API_URL`
3. Restart dev server after env changes

### Authentication Issues
1. Check localStorage for `auth-storage` key
2. Verify token format (should be JWT)
3. Check Network tab for Authorization header

### CORS Errors
Backend should have CORS enabled for `http://localhost:3000`:
```typescript
// In NestJS main.ts
app.enableCors({
  origin: 'http://localhost:3000',
  credentials: true,
});
```

### React Query DevTools
Open the floating React Query icon (bottom-right in dev mode) to:
- Inspect cached queries
- See active/inactive queries
- Manually invalidate cache
- View query timings

## 📋 Migration Checklist

Use this to track your integration progress:

- [ ] Update auth pages (login, signup)
- [ ] Update home page with real data
- [ ] Update treks listing page
- [ ] Update trek detail page
- [ ] Update operators listing page
- [ ] Update operator detail page
- [ ] Update operator dashboard
- [ ] Update operator bookings page
- [ ] Update operator offerings page
- [ ] Add route protection
- [ ] Replace all mock data imports
- [ ] Test all user flows
- [ ] Test error scenarios
- [ ] Add loading states
- [ ] Add error boundaries
- [ ] Test authentication flow
- [ ] Test booking flow
- [ ] Test review flow

## 💡 Tips

1. **Use React Query DevTools** - Essential for debugging queries
2. **Check Network Tab** - See actual API requests/responses
3. **Use TypeScript** - Leverage autocomplete for all API types
4. **Start Small** - Integrate one page at a time
5. **Test Error Cases** - Try invalid data, network failures, etc.
6. **Keep Console Open** - API errors will be logged there

## 🎉 You're Ready!

Everything is set up and ready to use. Start by integrating one page at a time, referring to the usage examples and documentation as needed.

For detailed implementation patterns, see [USAGE_EXAMPLES.md](USAGE_EXAMPLES.md).

Happy coding! 🚀
