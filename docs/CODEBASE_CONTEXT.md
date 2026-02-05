# gokredo Frontend - Codebase Context

## Project Overview

**gokredo** is a Next.js 14+ (App Router) trek booking platform that connects travelers with trek operators. The application supports three user roles: **Traveler**, **Operator**, and **Admin**.

### Tech Stack
- **Framework**: Next.js 16.1.1 (App Router)
- **React**: 19.2.3
- **Styling**: Tailwind CSS 4 + Material UI 7.3.7
- **Animation**: Framer Motion 12.25.0
- **Icons**: Material UI Icons
- **Language**: TypeScript 5

---

## Current Architecture

### Folder Structure

```
app/
├── (routes)
│   ├── admin/                    # Admin dashboard & management
│   ├── auth/                     # Auth pages (login, signup, etc.)
│   ├── operator/                 # Operator dashboard & features
│   │   ├── bookings/
│   │   ├── dashboard/
│   │   ├── inventory/
│   │   ├── onboarding/
│   │   ├── payouts/
│   │   └── treks-inventory/
│   ├── operators/                # Public operator listing/details
│   ├── treks/                    # Public trek listing/details
│   └── contact/
│
├── components/
│   ├── admin/                    # Admin-specific components
│   ├── common/                   # Shared components (Header, Footer, Modal)
│   ├── home/                     # Homepage sections
│   ├── operator/                 # Operator-specific components
│   ├── operators/                # Operator listing components
│   ├── treks/                    # Trek listing components
│   └── ui/                       # Reusable UI components
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Select.tsx
│       ├── Table.tsx
│       ├── Toast.tsx
│       └── ...
│
├── data/                         # Mock data (currently used)
│   ├── bookings.ts
│   ├── inventory.ts
│   ├── operators.ts
│   ├── treks.ts
│   └── users.ts
│
├── layout.tsx                    # Root layout
├── page.tsx                      # Homepage
└── globals.css
```

### Current State

**✅ Complete:**
- UI/UX design system with shared components
- Page layouts for all major flows
- Mock data structure
- Routing structure
- Role-based page layouts

**❌ Missing:**
- API integration
- Authentication system
- State management
- Role-based access control
- Protected routes
- Data persistence
- Error handling
- Loading states

---

## Design System

### Color Palette
- **Primary Green**: `#2F6F4E`
- **Background**: `#F7F8F5`
- **Text Primary**: `#1C1E1A`
- **Text Secondary**: `#6B7280`
- **Border**: `#E5E7EB`

### UI Components (in `app/components/ui/`)
- **Button**: 3 variants (primary, secondary, outline)
- **Input**: Text inputs with label and error states
- **Select**: Dropdown with Material UI integration
- **Textarea**: Multi-line text input
- **Table/DataTable**: Reusable table with sorting/filtering
- **Toast**: Notification system (implemented but not used)
- **ConfirmModal**: Confirmation dialogs
- **FileUpload**: File upload component

### Typography
- **Fonts**: Geist Sans, Geist Mono
- **Scale**: Uses Tailwind utilities with semantic sizing

---

## User Roles & Flows

### 1. **Traveler** (User Role)
**Public Pages:**
- Browse treks and operators
- View trek details with offerings
- View operator profiles

**Authenticated Pages:**
- Create bookings
- View my bookings
- Leave reviews (after completing trek)
- Manage profile

### 2. **Operator** (Business Owner)
**Onboarding:**
- Signup → Onboard with business details → Admin approval

**Dashboard Features:**
- Dashboard stats (bookings, revenue, reviews)
- Manage offerings (create, update, delete)
- Manage offering dates/inventory
- View and confirm/cancel bookings
- Respond to reviews
- View payouts

### 3. **Admin**
**Management Features:**
- Approve/reject operator onboarding
- Approve/reject trek requests
- Manage operators (suspend/activate)
- Manage travelers
- View platform statistics

---

## Backend API Overview

**Base URL**: (To be configured)

### Authentication Endpoints
- `POST /auth/signup-traveller` - Register traveler
- `POST /auth/signup-operator` - Register operator
- `POST /auth/signin` - Login
- `GET /auth/me` - Get current user profile
- `POST /auth/change-password` - Change password
- `POST /auth/logout` - Logout

**Auth Method**: JWT Bearer token

### Operator Endpoints
- `POST /operator/onboard` - Onboard with business details
- `GET /operator/profile` - Get operator profile
- `GET /operator/dashboard` - Get dashboard statistics

### Trek Endpoints
- `GET /trek` - Get all approved treks
- `GET /trek/{id}` - Get trek details
- `POST /trek/request` - Request new trek (operator only)

### Offering Endpoints
- `POST /offering` - Create offering
- `GET /offering` - Get all active offerings
- `GET /offering/{id}` - Get offering details
- `PUT /offering/{id}` - Update offering
- `DELETE /offering/{id}` - Delete offering
- `GET /offering/operator/my` - Get my offerings
- `GET /offering/trek/{trekId}` - Get offerings by trek

### Booking Endpoints
- `POST /booking` - Create booking (traveler)
- `GET /booking/my` - Get my bookings (traveler)
- `GET /booking/operator` - Get operator bookings (operator)
- `PUT /booking/{id}/confirm` - Confirm booking (operator)
- `PUT /booking/{id}/cancel` - Cancel booking

### Offering Date Endpoints
- `POST /offering-date` - Create offering date
- `GET /offering-date/offering/{offeringId}` - Get dates for offering
- `DELETE /offering-date/{id}` - Delete offering date

### Review Endpoints
- `POST /review` - Create review (traveler, completed booking)
- `GET /review/trek/{trekId}` - Get trek reviews
- `GET /review/operator/{operatorId}` - Get operator reviews
- `GET /review/my` - Get reviews for my offerings (operator)
- `PUT /review/{id}/respond` - Respond to review (operator)

---

## Data Models (from OpenAPI)

### Key DTOs

**User**
```typescript
{
  id: string;
  email: string;
  name: string;
  role: 'traveller' | 'operator' | 'admin';
  phoneNumber?: string;
  avatar?: string;
}
```

**Trek**
```typescript
{
  id: string;
  title: string;
  location: string;
  duration: string;
  difficulty: 'easy' | 'moderate' | 'hard' | 'expert';
  description: string;
  altitude: number;
  mainImage: string;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
}
```

**Offering**
```typescript
{
  id: string;
  operatorId: string;
  trekId: string;
  price: number;
  groupSizeMin: number;
  groupSizeMax: number;
  stayType?: string;
  itinerary: object;
  inclusions: string[];
  exclusions: string[];
  status: 'active' | 'draft' | 'paused';
}
```

**Booking**
```typescript
{
  id: string;
  bookingNumber: string;
  offeringId: string;
  userId: string;
  travellerName: string;
  travellerEmail: string;
  travellerContact: string;
  headcount: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  departureDate: string;
}
```

---

## Current Patterns

### Component Structure
- Client components use `"use client"` directive
- Server components by default
- Dynamic imports for heavy components (e.g., OperatorDashboard)
- Props drilling for data (to be replaced with state management)

### Routing
- App Router with nested layouts
- Role selection via query params: `/auth/login?role=operator`
- Manual role-based redirects in components

### Styling
- Tailwind utility-first
- Consistent design tokens
- Framer Motion for animations
- Material UI for icons and some components

---

## Key Observations

1. **No API Integration**: All data is currently mocked in `/app/data/`
2. **No Auth System**: Login flow is UI-only, no token management
3. **No State Management**: Data passed via props, no global state
4. **No Protected Routes**: Anyone can access any page
5. **No Error Handling**: No error boundaries or API error handling
6. **No Loading States**: Limited loading indicators
7. **Type Safety**: Good TypeScript usage but types should match backend DTOs
8. **Code Quality**: Clean, modular, and well-structured components

---

## Next Steps

See `API_INTEGRATION_PLAN.md` for detailed implementation strategy.
