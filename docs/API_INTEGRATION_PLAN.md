# gokredo Frontend - API Integration & Architecture Plan

## Executive Summary

This document outlines a **modular, scalable, and maintainable** approach to integrating your backend API with the existing Next.js frontend. The plan emphasizes:

- **Separation of concerns** (API layer, state management, UI)
- **Type safety** throughout the application
- **Reusability** and **testability**
- **Progressive enhancement** (can implement incrementally)

---

## Tech Stack Recommendations

### 1. **State Management: Zustand** ✅
**Why Zustand over Redux Toolkit?**
- ✅ Minimal boilerplate (~50% less code than RTK)
- ✅ Perfect for React Server Components (works with both client and server)
- ✅ Built-in TypeScript support
- ✅ No Context Provider hell
- ✅ Easy to persist state
- ✅ Smaller bundle size (~1KB vs 12KB for RTK)

**When to use:**
- User authentication state
- User profile data
- UI state (modals, toasts, filters)
- Shopping cart/booking flow state

### 2. **Data Fetching: TanStack Query (React Query)** ✅
**Why React Query?**
- ✅ Automatic caching and background refetching
- ✅ Optimistic updates
- ✅ Infinite scroll & pagination support
- ✅ Request deduplication
- ✅ Built-in loading, error, and success states
- ✅ Perfect for server state management
- ✅ Works seamlessly with Next.js 14+ App Router

**When to use:**
- All API calls (GET, POST, PUT, DELETE)
- Server data caching
- Real-time data synchronization

### 3. **HTTP Client: Axios** ✅
**Why Axios over fetch?**
- ✅ Automatic JSON transformation
- ✅ Request/response interceptors (for auth tokens)
- ✅ Request cancellation
- ✅ Better error handling
- ✅ TypeScript support
- ✅ Progress tracking for uploads

### 4. **Form Management: React Hook Form** ✅
**Why React Hook Form?**
- ✅ Minimal re-renders (better performance)
- ✅ Built-in validation
- ✅ Integrates with Zod for schema validation
- ✅ TypeScript support
- ✅ Smaller bundle size

### 5. **Validation: Zod** ✅
**Why Zod?**
- ✅ TypeScript-first schema validation
- ✅ Runtime type checking
- ✅ Works with React Hook Form
- ✅ Generate TypeScript types from schemas

### 6. **Additional Tools**
- **JWT Decode**: For token parsing
- **Date-fns**: For date manipulation
- **React Hot Toast**: Already have Toast component, can enhance
- **OpenAPI TypeScript Codegen** (optional): Generate types from OpenAPI spec

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        UI LAYER (Components)                 │
│  - Pages (app/*)                                            │
│  - Components (app/components/*)                            │
└──────────────┬──────────────────────────────────────────────┘
               │
               │ uses hooks
               ▼
┌─────────────────────────────────────────────────────────────┐
│                    HOOKS LAYER (React Query)                 │
│  - useAuth, useUser, useTreks, useBookings, etc.            │
│  - Custom hooks for each domain                             │
└──────────────┬──────────────────────────────────────────────┘
               │
               │ calls services
               ▼
┌─────────────────────────────────────────────────────────────┐
│                    SERVICE LAYER (API Clients)               │
│  - authService, trekService, bookingService, etc.           │
│  - Business logic and data transformation                   │
└──────────────┬──────────────────────────────────────────────┘
               │
               │ uses
               ▼
┌─────────────────────────────────────────────────────────────┐
│                    HTTP CLIENT (Axios Instance)              │
│  - Request/response interceptors                            │
│  - Token management                                         │
│  - Error handling                                           │
└──────────────┬──────────────────────────────────────────────┘
               │
               │ sends requests
               ▼
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND API                               │
└─────────────────────────────────────────────────────────────┘

STATE MANAGEMENT (Zustand)
- authStore (user, token, login, logout)
- uiStore (modals, toasts, loading states)
- bookingStore (temporary booking data during checkout)
```

---

## Folder Structure (New Additions)

```
app/
├── lib/                              # Core library code
│   ├── api/                          # API layer
│   │   ├── client.ts                 # Axios instance with interceptors
│   │   ├── services/                 # API service functions
│   │   │   ├── auth.service.ts
│   │   │   ├── trek.service.ts
│   │   │   ├── offering.service.ts
│   │   │   ├── booking.service.ts
│   │   │   ├── operator.service.ts
│   │   │   ├── review.service.ts
│   │   │   └── index.ts              # Export all services
│   │   └── types/                    # API response types
│   │       ├── auth.types.ts
│   │       ├── trek.types.ts
│   │       ├── offering.types.ts
│   │       ├── booking.types.ts
│   │       ├── operator.types.ts
│   │       ├── review.types.ts
│   │       └── common.types.ts
│   │
│   ├── hooks/                        # React Query hooks
│   │   ├── auth/
│   │   │   ├── useAuth.ts            # Login, signup, logout
│   │   │   ├── useUser.ts            # Current user profile
│   │   │   └── useChangePassword.ts
│   │   ├── treks/
│   │   │   ├── useTreks.ts           # Get all treks
│   │   │   ├── useTrek.ts            # Get single trek
│   │   │   └── useRequestTrek.ts     # Request new trek
│   │   ├── offerings/
│   │   │   ├── useOfferings.ts
│   │   │   ├── useOffering.ts
│   │   │   ├── useCreateOffering.ts
│   │   │   ├── useUpdateOffering.ts
│   │   │   └── useDeleteOffering.ts
│   │   ├── bookings/
│   │   │   ├── useBookings.ts
│   │   │   ├── useCreateBooking.ts
│   │   │   ├── useConfirmBooking.ts
│   │   │   └── useCancelBooking.ts
│   │   ├── operator/
│   │   │   ├── useOnboard.ts
│   │   │   ├── useOperatorProfile.ts
│   │   │   └── useOperatorDashboard.ts
│   │   └── reviews/
│   │       ├── useReviews.ts
│   │       ├── useCreateReview.ts
│   │       └── useRespondToReview.ts
│   │
│   ├── store/                        # Zustand stores
│   │   ├── authStore.ts              # Auth state (user, token)
│   │   ├── uiStore.ts                # UI state (modals, toasts)
│   │   ├── bookingStore.ts           # Booking flow state
│   │   └── index.ts                  # Export all stores
│   │
│   ├── utils/                        # Utility functions
│   │   ├── storage.ts                # LocalStorage helpers
│   │   ├── token.ts                  # JWT helpers
│   │   ├── format.ts                 # Date, currency formatting
│   │   ├── validators.ts             # Form validators
│   │   └── constants.ts              # App constants
│   │
│   └── providers/                    # React context providers
│       ├── QueryProvider.tsx         # React Query provider
│       ├── AuthProvider.tsx          # Auth guard HOC
│       └── ToastProvider.tsx         # Toast notifications
│
├── middleware.ts                     # Next.js middleware for auth
└── ... (existing structure)
```

---

## Implementation Plan (Step-by-Step)

### **Phase 1: Foundation Setup** (Days 1-2)

#### Step 1.1: Install Dependencies
```bash
npm install axios @tanstack/react-query zustand
npm install react-hook-form @hookform/resolvers zod
npm install jwt-decode date-fns
npm install @tanstack/react-query-devtools -D
```

#### Step 1.2: Setup Environment Variables
Create `.env.local`:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000/api
NEXT_PUBLIC_APP_URL=http://localhost:3001
```

#### Step 1.3: Create Core API Client
**File**: `app/lib/api/client.ts`

**Purpose**: Centralized Axios instance with:
- Base URL configuration
- Request interceptors (add auth token)
- Response interceptors (handle errors, refresh token logic)
- Error transformation

**Key Features**:
```typescript
// Pseudo-code structure
- createAxiosInstance()
- addAuthTokenToRequests()
- handleUnauthorizedResponses()
- transformErrorResponses()
```

#### Step 1.4: Setup TypeScript Types
**Files**: `app/lib/api/types/*.types.ts`

**Purpose**: Define all API request/response types matching backend DTOs
- Use OpenAPI spec as reference
- Create enums for status, roles, etc.
- Define request DTOs and response DTOs separately

#### Step 1.5: Create Zustand Auth Store
**File**: `app/lib/store/authStore.ts`

**Purpose**: Global auth state management
```typescript
interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}
```

#### Step 1.6: Setup React Query Provider
**File**: `app/lib/providers/QueryProvider.tsx`

**Purpose**: Wrap app with QueryClientProvider
- Configure default query options (staleTime, cacheTime, retry)
- Add React Query DevTools for development

**Integration**: Update `app/layout.tsx` to wrap children

---

### **Phase 2: Authentication System** (Days 3-4)

#### Step 2.1: Create Auth Service
**File**: `app/lib/api/services/auth.service.ts`

**Functions**:
```typescript
- signupTraveller(data: SignupDto)
- signupOperator(data: SignupDto)
- signin(data: SigninDto)
- getMe()
- changePassword(data: ChangePasswordDto)
- logout()
```

#### Step 2.2: Create Auth Hooks
**Files**: `app/lib/hooks/auth/*.ts`

**Hooks**:
```typescript
- useAuth() -> { login, logout, signup, isLoading, error }
- useUser() -> { user, isLoading, error, refetch }
- useChangePassword() -> { mutate, isLoading, error }
```

**Features**:
- Use React Query mutations for POST requests
- Auto-update Zustand store on success
- Handle token storage in localStorage
- Redirect logic after login/logout

#### Step 2.3: Create Auth Middleware
**File**: `middleware.ts` (Next.js middleware)

**Purpose**:
- Protect routes based on authentication
- Redirect unauthenticated users to `/auth/login`
- Redirect authenticated users away from auth pages
- Role-based route protection

**Protected Routes**:
```typescript
- /operator/* -> require operator role
- /admin/* -> require admin role
- /booking/* -> require traveller role
```

#### Step 2.4: Update Login/Signup Pages
**Files**: 
- `app/auth/login/page.tsx`
- `app/auth/signup/page.tsx`

**Changes**:
- Replace mock login with `useAuth()` hook
- Add form validation with React Hook Form + Zod
- Show loading states
- Handle errors and display messages
- Store token and redirect based on role

#### Step 2.5: Update Header Component
**File**: `app/components/common/header/Header.tsx`

**Changes**:
- Use `useUser()` to get current user
- Show different menu items based on role
- Add logout functionality
- Show user avatar/name

---

### **Phase 3: Trek & Offering Integration** (Days 5-6)

#### Step 3.1: Create Trek & Offering Services
**Files**:
- `app/lib/api/services/trek.service.ts`
- `app/lib/api/services/offering.service.ts`

#### Step 3.2: Create Trek & Offering Hooks
**Files**: `app/lib/hooks/treks/*.ts` and `app/lib/hooks/offerings/*.ts`

**Key Hooks**:
```typescript
// Treks
- useTreks(filters?) -> { treks, isLoading, error }
- useTrek(id) -> { trek, isLoading, error }
- useRequestTrek() -> { mutate, isLoading, error }

// Offerings
- useOfferings(trekId?) -> { offerings, isLoading, error }
- useOffering(id) -> { offering, isLoading, error }
- useMyOfferings() -> { offerings, isLoading, error }
- useCreateOffering() -> { mutate, isLoading, error }
- useUpdateOffering() -> { mutate, isLoading, error }
- useDeleteOffering() -> { mutate, isLoading, error }
```

#### Step 3.3: Update Trek Pages
**Files**:
- `app/treks/page.tsx` - Trek listing
- `app/treks/[id]/page.tsx` - Trek details

**Changes**:
- Replace mock data with `useTreks()` and `useTrek()`
- Add loading skeletons
- Add error states
- Implement filters and search
- Show offerings for each trek

#### Step 3.4: Update Operator Trek Management
**Files**:
- `app/operator/treks/add/page.tsx`
- `app/operator/treks-inventory/page.tsx`

**Changes**:
- Use `useRequestTrek()` for adding treks
- Use `useMyOfferings()` for inventory
- Implement CRUD operations for offerings

---

### **Phase 4: Booking System** (Days 7-8)

#### Step 4.1: Create Booking Service & Hooks
**Files**:
- `app/lib/api/services/booking.service.ts`
- `app/lib/hooks/bookings/*.ts`

#### Step 4.2: Create Booking Store (Zustand)
**File**: `app/lib/store/bookingStore.ts`

**Purpose**: Store temporary booking data during checkout flow
```typescript
interface BookingStore {
  selectedOffering: Offering | null;
  selectedDate: OfferingDate | null;
  travelerInfo: TravelerInfo | null;
  setSelectedOffering: (offering: Offering) => void;
  setSelectedDate: (date: OfferingDate) => void;
  setTravelerInfo: (info: TravelerInfo) => void;
  clearBooking: () => void;
}
```

#### Step 4.3: Update Booking Pages
**Traveler Side**:
- Trek details page → "Book Now" button → Booking form
- Use `useCreateBooking()` mutation
- Show booking confirmation

**Operator Side**:
- `app/operator/bookings/page.tsx`
- Use `useBookings()` to fetch operator bookings
- Implement confirm/cancel actions

---

### **Phase 5: Operator Features** (Days 9-10)

#### Step 5.1: Operator Onboarding
**File**: `app/operator/onboarding/page.tsx`

**Changes**:
- Use `useOnboard()` mutation
- Handle file uploads (convert to URLs or base64)
- Show pending approval state

#### Step 5.2: Operator Dashboard
**File**: `app/operator/dashboard/page.tsx`

**Changes**:
- Use `useOperatorDashboard()` hook
- Display real-time stats
- Show charts and graphs (consider recharts or chart.js)

#### Step 5.3: Offering Date Management
**Create new component**: Inventory calendar
- Use `useOfferingDates()` hook
- Add/remove dates
- Show availability

---

### **Phase 6: Reviews & Admin** (Days 11-12)

#### Step 6.1: Review System
**Service & Hooks**:
- Create review service and hooks
- Implement create review (travelers)
- Implement respond to review (operators)

**UI Updates**:
- Add review section to trek details page
- Add review management in operator dashboard

#### Step 6.2: Admin Dashboard
**File**: `app/admin/page.tsx`

**Changes**:
- Create admin-specific API services
- Implement approval workflows
- Add user management features

---

### **Phase 7: Error Handling & Polish** (Days 13-14)

#### Step 7.1: Global Error Handling
**File**: `app/error.tsx` (Next.js error boundary)

**Features**:
- Catch and display runtime errors
- Log errors to monitoring service (optional: Sentry)
- Provide user-friendly error messages

#### Step 7.2: Loading States
**File**: `app/loading.tsx` and component-level loading states

**Improvements**:
- Skeleton loaders for lists
- Spinner for buttons
- Progressive loading for images

#### Step 7.3: Toast Notifications
**File**: `app/lib/providers/ToastProvider.tsx`

**Integration**:
- Show success/error toasts for mutations
- Auto-dismiss after 3-5 seconds
- Queue multiple toasts

#### Step 7.4: Validation & Error Messages
**Files**: `app/lib/utils/validators.ts`

**Features**:
- Zod schemas for all forms
- Consistent error message formatting
- Field-level validation

---

## Detailed Implementation Examples

### Example 1: Auth Store (Zustand)

```typescript
// app/lib/store/authStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'traveller' | 'operator' | 'admin';
  avatar?: string;
}

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      
      login: (token, user) => {
        set({ token, user, isAuthenticated: true });
      },
      
      logout: () => {
        set({ token: null, user: null, isAuthenticated: false });
      },
      
      updateUser: (updatedUser) => {
        set((state) => ({
          user: state.user ? { ...state.user, ...updatedUser } : null,
        }));
      },
    }),
    {
      name: 'auth-storage', // localStorage key
      partialize: (state) => ({ 
        token: state.token, 
        user: state.user,
        isAuthenticated: state.isAuthenticated 
      }),
    }
  )
);
```

### Example 2: Axios Client

```typescript
// app/lib/api/client.ts
import axios from 'axios';
import { useAuthStore } from '@/lib/store/authStore';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Unauthorized - clear auth and redirect
      useAuthStore.getState().logout();
      if (typeof window !== 'undefined') {
        window.location.href = '/auth/login';
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
```

### Example 3: Auth Service

```typescript
// app/lib/api/services/auth.service.ts
import apiClient from '../client';
import type { SignupDto, SigninDto, AuthResponseDto, UserProfileDto } from '../types/auth.types';

export const authService = {
  signupTraveller: async (data: SignupDto): Promise<AuthResponseDto> => {
    const response = await apiClient.post<AuthResponseDto>('/auth/signup-traveller', data);
    return response.data;
  },

  signupOperator: async (data: SignupDto): Promise<AuthResponseDto> => {
    const response = await apiClient.post<AuthResponseDto>('/auth/signup-operator', data);
    return response.data;
  },

  signin: async (data: SigninDto): Promise<AuthResponseDto> => {
    const response = await apiClient.post<AuthResponseDto>('/auth/signin', data);
    return response.data;
  },

  getMe: async (): Promise<UserProfileDto> => {
    const response = await apiClient.get<UserProfileDto>('/auth/me');
    return response.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout');
  },
};
```

### Example 4: useAuth Hook (React Query)

```typescript
// app/lib/hooks/auth/useAuth.ts
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authService } from '@/lib/api/services/auth.service';
import { useAuthStore } from '@/lib/store/authStore';
import type { SigninDto, SignupDto } from '@/lib/api/types/auth.types';

export const useAuth = () => {
  const router = useRouter();
  const { login: setAuth, logout: clearAuth } = useAuthStore();

  const loginMutation = useMutation({
    mutationFn: (data: SigninDto) => authService.signin(data),
    onSuccess: (data) => {
      setAuth(data.access_token, {
        id: data.id,
        email: data.email,
        name: data.name,
        role: data.role,
      });
      
      // Redirect based on role
      if (data.role === 'operator') {
        router.push('/operator/dashboard');
      } else if (data.role === 'admin') {
        router.push('/admin');
      } else {
        router.push('/');
      }
    },
  });

  const signupTravellerMutation = useMutation({
    mutationFn: (data: SignupDto) => authService.signupTraveller(data),
    onSuccess: (data) => {
      setAuth(data.access_token, {
        id: data.id,
        email: data.email,
        name: data.name,
        role: data.role,
      });
      router.push('/');
    },
  });

  const signupOperatorMutation = useMutation({
    mutationFn: (data: SignupDto) => authService.signupOperator(data),
    onSuccess: (data) => {
      setAuth(data.access_token, {
        id: data.id,
        email: data.email,
        name: data.name,
        role: data.role,
      });
      router.push('/operator/onboarding');
    },
  });

  const logout = () => {
    authService.logout().finally(() => {
      clearAuth();
      router.push('/auth/login');
    });
  };

  return {
    login: loginMutation.mutate,
    signupTraveller: signupTravellerMutation.mutate,
    signupOperator: signupOperatorMutation.mutate,
    logout,
    isLoading: loginMutation.isPending || signupTravellerMutation.isPending || signupOperatorMutation.isPending,
    error: loginMutation.error || signupTravellerMutation.error || signupOperatorMutation.error,
  };
};
```

### Example 5: Protected Route Middleware

```typescript
// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('auth-storage')?.value;
  const { pathname } = request.nextUrl;

  // Parse user from token (simplified - use jwt-decode in real implementation)
  let user = null;
  try {
    user = token ? JSON.parse(token) : null;
  } catch {
    user = null;
  }

  // Public routes
  const publicRoutes = ['/', '/treks', '/operators', '/auth', '/contact'];
  const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));

  // If not authenticated and trying to access protected route
  if (!user && !isPublicRoute) {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  // Role-based protection
  if (user) {
    if (pathname.startsWith('/operator') && user.role !== 'operator') {
      return NextResponse.redirect(new URL('/auth/unauthorized', request.url));
    }
    if (pathname.startsWith('/admin') && user.role !== 'admin') {
      return NextResponse.redirect(new URL('/auth/unauthorized', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
```

### Example 6: Trek Listing with React Query

```typescript
// app/treks/page.tsx
'use client';

import { useTreks } from '@/lib/hooks/treks/useTreks';
import { TrekCard } from '@/components/treks/TrekCard';
import { useState } from 'react';

export default function TreksPage() {
  const [filters, setFilters] = useState({
    difficulty: null,
    location: null,
  });

  const { data: treks, isLoading, error } = useTreks(filters);

  if (isLoading) {
    return <div>Loading treks...</div>; // Replace with skeleton
  }

  if (error) {
    return <div>Error loading treks: {error.message}</div>;
  }

  return (
    <div>
      <h1>Explore Treks</h1>
      {/* Filters */}
      <div>
        {/* Filter components */}
      </div>
      
      {/* Trek Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {treks?.map(trek => (
          <TrekCard key={trek.id} trek={trek} />
        ))}
      </div>
    </div>
  );
}

// app/lib/hooks/treks/useTreks.ts
import { useQuery } from '@tanstack/react-query';
import { trekService } from '@/lib/api/services/trek.service';

export const useTreks = (filters = {}) => {
  return useQuery({
    queryKey: ['treks', filters],
    queryFn: () => trekService.getAllTreks(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};
```

---

## Best Practices & Guidelines

### 1. **API Layer Best Practices**
- ✅ Keep services pure (no side effects)
- ✅ Return data, not responses
- ✅ Handle errors in interceptors
- ✅ Use TypeScript for all types
- ✅ Group services by domain

### 2. **React Query Best Practices**
- ✅ Use query keys consistently: `['resource', id, filters]`
- ✅ Set appropriate staleTime (5-10 min for static data)
- ✅ Use mutations for POST/PUT/DELETE
- ✅ Invalidate queries after mutations
- ✅ Enable React Query DevTools in development

### 3. **Zustand Best Practices**
- ✅ Keep stores small and focused
- ✅ Use persist middleware for auth
- ✅ Don't store server data (use React Query instead)
- ✅ Use selectors for performance

### 4. **Form Handling Best Practices**
- ✅ Use React Hook Form for all forms
- ✅ Validate with Zod schemas
- ✅ Show field-level errors
- ✅ Disable submit during loading
- ✅ Reset form after success

### 5. **Error Handling Best Practices**
- ✅ Use error boundaries for runtime errors
- ✅ Show user-friendly error messages
- ✅ Log errors to console/monitoring service
- ✅ Provide retry options for failed requests
- ✅ Handle network errors gracefully

### 6. **Security Best Practices**
- ✅ Never store sensitive data in localStorage (only tokens)
- ✅ Implement CSRF protection
- ✅ Validate all user inputs
- ✅ Use HTTPS in production
- ✅ Implement rate limiting on backend

---

## Migration Strategy

### Option A: Big Bang (Not Recommended)
Replace all mock data at once - risky and hard to debug.

### Option B: Incremental Migration (Recommended) ✅

**Week 1**: Authentication & User Management
- Setup infrastructure (API client, stores, hooks)
- Implement auth flow
- Protect routes

**Week 2**: Trek & Offering System
- Implement trek listing/details
- Add offering management
- Operator trek inventory

**Week 3**: Booking System
- Traveler booking flow
- Operator booking management
- Date/inventory management

**Week 4**: Reviews & Admin
- Review system
- Admin dashboard
- Final polish

**Advantages**:
- Test each feature independently
- Catch issues early
- Easier to debug
- Can deploy incrementally

---

## Testing Strategy

### 1. **Unit Tests**
- Test services (mock Axios)
- Test utility functions
- Test Zustand stores

### 2. **Integration Tests**
- Test hooks with React Query
- Test forms with React Hook Form
- Test protected routes

### 3. **E2E Tests (Optional)**
- Use Playwright or Cypress
- Test critical user flows
- Test auth flows

---

## Performance Optimization

### 1. **Code Splitting**
- Use dynamic imports for heavy components
- Lazy load routes
- Split vendor bundles

### 2. **Caching**
- Use React Query caching
- Set appropriate staleTime
- Implement optimistic updates

### 3. **Image Optimization**
- Use Next.js Image component
- Lazy load images
- Use proper image formats (WebP)

### 4. **Bundle Size**
- Monitor bundle size
- Tree shake unused code
- Use production builds

---

## Environment Setup

### Development
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3000
NEXT_PUBLIC_APP_URL=http://localhost:3001
NODE_ENV=development
```

### Staging
```env
NEXT_PUBLIC_API_BASE_URL=https://api-staging.gokredo.com
NEXT_PUBLIC_APP_URL=https://staging.gokredo.com
NODE_ENV=production
```

### Production
```env
NEXT_PUBLIC_API_BASE_URL=https://api.gokredo.com
NEXT_PUBLIC_APP_URL=https://gokredo.com
NODE_ENV=production
```

---

## Deployment Checklist

- [ ] Environment variables configured
- [ ] API base URL correct
- [ ] Authentication working
- [ ] Protected routes enforced
- [ ] Error handling implemented
- [ ] Loading states added
- [ ] Forms validated
- [ ] Mobile responsive
- [ ] Performance optimized
- [ ] Security headers configured
- [ ] CORS configured on backend
- [ ] Rate limiting enabled
- [ ] Error monitoring setup (Sentry)
- [ ] Analytics integrated (optional)

---

## Common Pitfalls to Avoid

1. **❌ Storing server data in Zustand**
   - Use React Query for server state
   - Use Zustand only for client state

2. **❌ Not invalidating queries after mutations**
   - Always invalidate related queries
   - Use optimistic updates for better UX

3. **❌ Not handling loading states**
   - Show skeletons or spinners
   - Disable buttons during loading

4. **❌ Poor error messages**
   - Parse backend errors properly
   - Show user-friendly messages

5. **❌ Not protecting routes**
   - Use middleware for auth
   - Implement role-based access

6. **❌ Hardcoding API URLs**
   - Use environment variables
   - Support multiple environments

7. **❌ Not using TypeScript properly**
   - Type all API responses
   - Avoid `any` types

---

## Summary

This plan provides a **modular, scalable, and maintainable** architecture for your gokredo frontend. The tech stack (Zustand + React Query + Axios) is battle-tested, performant, and developer-friendly.

**Key Benefits**:
- ✅ Clear separation of concerns
- ✅ Type-safe throughout
- ✅ Easy to test
- ✅ Scalable structure
- ✅ Incremental migration path
- ✅ Optimized for Next.js 14+ App Router
- ✅ Modern React patterns

**Estimated Timeline**: 2-3 weeks for full implementation

**Next Steps**:
1. Review and approve this plan
2. Start with Phase 1 (Foundation)
3. Implement incrementally
4. Test each phase before moving forward

Feel free to ask questions or request modifications to this plan!
