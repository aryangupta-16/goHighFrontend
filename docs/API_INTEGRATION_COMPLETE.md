# API Integration Setup - Complete

## Overview
Complete API integration with modular architecture including API client, services, state management (Zustand), and data fetching (React Query).

## Architecture

```
app/lib/
├── api/
│   ├── client.ts              # Axios client with interceptors
│   ├── services/
│   │   ├── auth.service.ts    # Authentication endpoints
│   │   ├── operator.service.ts # Operator endpoints
│   │   ├── trek.service.ts    # Trek endpoints
│   │   ├── offering.service.ts # Offering endpoints
│   │   ├── booking.service.ts # Booking endpoints
│   │   ├── review.service.ts  # Review endpoints
│   │   └── index.ts           # Barrel export
│   └── types/                 # Modular TypeScript types
│       ├── auth.ts
│       ├── operator.ts
│       ├── trek.ts
│       ├── offering.ts
│       ├── booking.ts
│       ├── review.ts
│       ├── common.ts
│       └── index.ts
├── store/
│   ├── auth.store.ts          # Auth state (Zustand + persist)
│   ├── ui.store.ts            # UI state (toasts, modals, loading)
│   └── index.ts
├── hooks/
│   ├── auth/
│   │   ├── useAuth.ts         # Auth hooks (signup, signin, logout, etc.)
│   │   └── index.ts
│   ├── operators/
│   │   ├── useOperators.ts    # Operator hooks
│   │   └── index.ts
│   ├── treks/
│   │   ├── useTreks.ts        # Trek hooks
│   │   └── index.ts
│   ├── offerings/
│   │   ├── useOfferings.ts    # Offering hooks
│   │   └── index.ts
│   ├── bookings/
│   │   ├── useBookings.ts     # Booking hooks
│   │   └── index.ts
│   ├── reviews/
│   │   ├── useReviews.ts      # Review hooks
│   │   └── index.ts
│   └── index.ts
└── providers/
    ├── QueryProvider.tsx      # React Query provider
    └── index.ts
```

## Features Implemented

### 1. API Client (`app/lib/api/client.ts`)
- Axios instance with baseURL from environment variable
- 30-second timeout
- **Request Interceptor**: Automatically adds Bearer token from localStorage
- **Response Interceptor**: 
  - Handles 401/403 (redirects to login)
  - Handles 500 errors
  - Error message extraction utility

### 2. API Services
All services are properly typed with request/response DTOs:

#### Auth Service (`auth.service.ts`)
- `signupTraveller(data)` - Register traveller
- `signupOperator(data)` - Register operator
- `signin(data)` - Login
- `getMe()` - Get authenticated user
- `changePassword(data)` - Change password
- `logout()` - Logout

#### Operator Service (`operator.service.ts`)
- `getAllOperators(params)` - Get all operators with filters
- `getOperatorById(id)` - Get operator details
- `onboard(data)` - Onboard operator
- `getProfile()` - Get operator profile
- `getDashboard()` - Get dashboard stats

#### Trek Service (`trek.service.ts`)
- `getAllTreks()` - Get all treks
- `getTrekById(id)` - Get trek details
- `requestTrek(data)` - Request new trek

#### Offering Service (`offering.service.ts`)
- `createOffering(data)` - Create offering
- `getAllOfferings()` - Get all offerings
- `getOfferingById(id)` - Get offering details
- `updateOffering(id, data)` - Update offering
- `deleteOffering(id)` - Delete offering
- `getMyOfferings()` - Get operator's offerings
- `getOfferingsByTrek(trekId)` - Get offerings for trek
- `createOfferingDate(offeringId, data)` - Add offering date
- `getOfferingDates(offeringId)` - Get offering dates
- `deleteOfferingDate(offeringId, dateId)` - Delete offering date

#### Booking Service (`booking.service.ts`)
- `createBooking(data)` - Create booking
- `getMyBookings()` - Get user bookings
- `getOperatorBookings()` - Get operator bookings
- `confirmBooking(id)` - Confirm booking
- `cancelBooking(id)` - Cancel booking

#### Review Service (`review.service.ts`)
- `createReview(data)` - Create review
- `getReviewsByTrek(trekId)` - Get trek reviews
- `getReviewsByOperator(operatorId)` - Get operator reviews
- `getMyReviews()` - Get user reviews
- `respondToReview(reviewId, data)` - Respond to review

### 3. Zustand Stores

#### Auth Store (`auth.store.ts`)
State managed with localStorage persistence:
```typescript
{
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setAuth: (user, token) => void;
  clearAuth: () => void;
  updateUser: (user) => void;
}
```

#### UI Store (`ui.store.ts`)
```typescript
{
  toasts: Toast[];
  modals: Record<string, boolean>;
  isLoading: boolean;
  isSidebarOpen: boolean;
  addToast: (toast) => void;
  removeToast: (id) => void;
  openModal: (id) => void;
  closeModal: (id) => void;
  setLoading: (isLoading) => void;
  toggleSidebar: () => void;
}
```

### 4. React Query Hooks

All hooks follow consistent patterns:
- Query keys properly structured
- Automatic cache invalidation on mutations
- Conditional fetching with `enabled` flag
- Type-safe parameters and returns

#### Auth Hooks (`useAuth.ts`)
- `useMe()` - Get authenticated user (only when logged in)
- `useSignupTraveller()` - Signup as traveller
- `useSignupOperator()` - Signup as operator
- `useSignin()` - Login (auto-redirects by role)
- `useChangePassword()` - Change password
- `useLogout()` - Logout (clears cache & redirects)
- `useAuth()` - Access auth store state

#### Operator Hooks (`useOperators.ts`)
- `useOperators(params)` - Get operators with filters
- `useOperator(id)` - Get operator details
- `useOnboardOperator()` - Onboard operator
- `useOperatorProfile()` - Get operator profile
- `useOperatorDashboard()` - Get dashboard stats

#### Trek Hooks (`useTreks.ts`)
- `useTreks()` - Get all treks
- `useTrek(id)` - Get trek details
- `useRequestTrek()` - Request new trek

#### Offering Hooks (`useOfferings.ts`)
- `useOfferings()` - Get all offerings
- `useOffering(id)` - Get offering details
- `useMyOfferings()` - Get operator's offerings
- `useOfferingsByTrek(trekId)` - Get offerings for trek
- `useOfferingDates(offeringId)` - Get offering dates
- `useCreateOffering()` - Create offering
- `useUpdateOffering()` - Update offering
- `useDeleteOffering()` - Delete offering
- `useCreateOfferingDate()` - Add offering date
- `useDeleteOfferingDate()` - Delete offering date

#### Booking Hooks (`useBookings.ts`)
- `useMyBookings()` - Get user bookings
- `useOperatorBookings()` - Get operator bookings
- `useCreateBooking()` - Create booking
- `useConfirmBooking()` - Confirm booking
- `useCancelBooking()` - Cancel booking

#### Review Hooks (`useReviews.ts`)
- `useReviewsByTrek(trekId)` - Get trek reviews
- `useReviewsByOperator(operatorId)` - Get operator reviews
- `useMyReviews()` - Get user reviews
- `useCreateReview()` - Create review
- `useRespondToReview()` - Respond to review

### 5. React Query Provider
- Configured with sensible defaults:
  - `staleTime`: 1 minute
  - `gcTime`: 5 minutes
  - `refetchOnWindowFocus`: false
  - `retry`: 1 for queries, 0 for mutations
- Includes React Query DevTools in development
- Integrated in root layout

## Environment Variables

`.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Usage Examples

### Authentication
```tsx
import { useSignin, useAuth } from '@/app/lib/hooks';

function LoginPage() {
  const { mutate: signin, isPending } = useSignin();
  const { user, isAuthenticated } = useAuth();

  const handleSubmit = (data: SigninDto) => {
    signin(data, {
      onSuccess: () => {
        // Auto-redirects based on role
      },
      onError: (error) => {
        console.error(error);
      }
    });
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

### Fetching Data
```tsx
import { useTreks, useTrek } from '@/app/lib/hooks';

function TreksPage() {
  const { data: treks, isLoading, error } = useTreks();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading treks</div>;

  return <div>{treks?.map(trek => ...)}</div>;
}

function TrekDetailPage({ id }: { id: string }) {
  const { data: trek, isLoading } = useTrek(id);
  
  return <div>{trek?.name}</div>;
}
```

### Mutations
```tsx
import { useCreateOffering } from '@/app/lib/hooks';

function CreateOfferingForm() {
  const { mutate: createOffering, isPending } = useCreateOffering();

  const handleSubmit = (data: CreateOfferingDto) => {
    createOffering(data, {
      onSuccess: () => {
        // Cache automatically invalidated
      }
    });
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

### Using UI Store
```tsx
import { useUIStore } from '@/app/lib/store';

function SomeComponent() {
  const addToast = useUIStore((state) => state.addToast);
  const setLoading = useUIStore((state) => state.setLoading);

  const handleAction = async () => {
    setLoading(true);
    try {
      // ... some action
      addToast({ message: 'Success!', type: 'success' });
    } finally {
      setLoading(false);
    }
  };
}
```

## Authentication Flow

1. User signs in → `useSignin()` mutation
2. On success → `setAuth()` stores user + token in Zustand store
3. Token persisted to localStorage via Zustand persist middleware
4. API client interceptor reads token from localStorage
5. Token added to all subsequent API requests as Bearer token
6. On 401 error → interceptor clears auth & redirects to login

## Cache Invalidation Strategy

All mutations automatically invalidate relevant queries:
- Creating/updating offering → invalidates offering lists
- Confirming booking → invalidates operator bookings
- Creating review → invalidates trek/operator reviews
- Logout → clears entire cache

## Next Steps

1. **Integrate hooks into existing components**:
   - Replace mock data with real API calls
   - Update pages to use React Query hooks
   - Add loading and error states

2. **Add error boundaries**:
   - Create error boundary components
   - Handle API errors gracefully

3. **Implement optimistic updates**:
   - For better UX on mutations
   - Use React Query's optimistic update features

4. **Add pagination**:
   - Implement infinite scroll or pagination
   - Use React Query's `useInfiniteQuery`

5. **Add search & filters**:
   - Implement debounced search
   - Add filter params to API calls

6. **Testing**:
   - Write tests for hooks
   - Mock API responses
   - Test error scenarios

## Key Design Decisions

✓ **Modular structure** - Each domain has its own service, hooks, and types
✓ **Type safety** - All functions properly typed with DTOs
✓ **Barrel exports** - Clean imports (`@/app/lib/hooks` instead of deep paths)
✓ **Centralized auth** - Single source of truth in auth store
✓ **Automatic token handling** - Interceptors manage auth seamlessly
✓ **Smart cache invalidation** - Mutations know what to invalidate
✓ **Conditional fetching** - Queries only run when needed (enabled flag)
✓ **Role-based redirects** - Auto-navigation based on user role

## Dependencies Used

All pre-installed:
- `axios` (^1.13.2) - HTTP client
- `zustand` (^5.0.10) - State management
- `@tanstack/react-query` (^5.90.17) - Data fetching
- `@tanstack/react-query-devtools` - Dev tools
- `jwt-decode` - Token decoding (if needed)
