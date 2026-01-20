# Admin Dashboard Implementation Plan

## Overview
Complete redesign of the admin dashboard to match the comprehensive 45+ endpoint ADMIN_API with proper modular architecture, separation of concerns, and scalable design patterns.

---

## 1. Architecture & Folder Structure

### Service Layer (`app/lib/api/services/admin.service.ts`)
Centralizes all 45+ admin API endpoints across 9 categories:

```typescript
// Core Service Methods (70+)
adminService.users.list(query)              // GET /admin/users
adminService.users.get(id)                  // GET /admin/users/:id
adminService.users.updateStatus(id, data)   // PUT /admin/users/:id/status
adminService.users.resetPassword(id, data)  // PUT /admin/users/:id/password
adminService.users.getActivity(id)          // GET /admin/users/:id/activity

adminService.operators.list(query)          // GET /admin/operators
adminService.operators.get(id)              // GET /admin/operators/:id
adminService.operators.updateStatus(id, data) // PUT /admin/operators/:id/status
adminService.operators.verify(id, data)     // PUT /admin/operators/:id/verify
adminService.operators.getDocuments(id)     // GET /admin/operators/:id/documents
adminService.operators.getRevenue(id)       // GET /admin/operators/:id/revenue
adminService.operators.delete(id)           // DELETE /admin/operators/:id

adminService.treks.list(query)              // GET /admin/treks
adminService.treks.get(id)                  // GET /admin/treks/:id
adminService.treks.updateStatus(id, data)   // PUT /admin/treks/:id/status
adminService.treks.update(id, data)         // PUT /admin/treks/:id
adminService.treks.getOfferings(id)         // GET /admin/treks/:id/offerings
adminService.treks.getStatistics(id)        // GET /admin/treks/:id/statistics
adminService.treks.delete(id)               // DELETE /admin/treks/:id

adminService.offerings.list(query)          // GET /admin/offerings
adminService.offerings.get(id)              // GET /admin/offerings/:id
adminService.offerings.updateStatus(id, data) // PUT /admin/offerings/:id/status
adminService.offerings.getDates(id)         // GET /admin/offerings/:id/dates
adminService.offerings.getStatistics(id)    // GET /admin/offerings/:id/statistics

adminService.bookings.list(query)           // GET /admin/bookings
adminService.bookings.get(id)               // GET /admin/bookings/:id
adminService.bookings.updateStatus(id, data) // PUT /admin/bookings/:id/status
adminService.bookings.getStatistics()       // GET /admin/bookings/statistics

adminService.reviews.list(query)            // GET /admin/reviews
adminService.reviews.get(id)                // GET /admin/reviews/:id
adminService.reviews.verify(id, data)       // PUT /admin/reviews/:id/verify
adminService.reviews.updateVisibility(id, data) // PUT /admin/reviews/:id/visibility
adminService.reviews.delete(id)             // DELETE /admin/reviews/:id

adminService.payouts.list(query)            // GET /admin/payouts
adminService.payouts.get(id)                // GET /admin/payouts/:id
adminService.payouts.updateStatus(id, data) // PUT /admin/payouts/:id/status
adminService.payouts.process(id, data)      // POST /admin/payouts/:id/process
adminService.payouts.getStatistics()        // GET /admin/payouts/statistics

adminService.dashboard.getMetrics()         // GET /admin/dashboard
```

### Hooks Layer (`app/lib/hooks/admin/`)
Query-based hooks with loading and error states:

```
admin/
├── index.ts                          # Barrel export
├── useAdminDashboard.ts              # Dashboard metrics
├── useAdminUsers.ts                  # User list, filters, pagination
├── useAdminOperators.ts              # Operator list, filters, pagination
├── useAdminTreks.ts                  # Trek list, filters, pagination
├── useAdminOfferings.ts              # Offering list, filters, pagination
├── useAdminBookings.ts               # Booking list, filters, pagination
├── useAdminReviews.ts                # Review list, filters, pagination
├── useAdminPayouts.ts                # Payout list, filters, pagination
├── useAdminActions.ts                # Mutation hooks (status updates, deletes)
└── types.ts                          # TS types for admin data
```

### Components Layer (`app/components/admin/`)
Modular, reusable admin-specific components:

```
admin/
├── AdminSidebar.tsx                  # Navigation sidebar with menu
├── AdminHeader.tsx                   # Top header with search & user menu
├── AdminLayout.tsx                   # Main layout wrapper
├── dashboard/
│   ├── DashboardMetrics.tsx          # KPI cards (users, operators, revenue, etc)
│   ├── RevenueChart.tsx              # Revenue trend chart
│   ├── BookingStatusChart.tsx        # Booking status distribution
│   ├── PendingApprovals.tsx          # Pending operators/treks widget
│   └── ActivityFeed.tsx              # Recent activities
├── users/
│   ├── UsersTable.tsx                # User list with pagination
│   ├── UserFilters.tsx               # Filter controls
│   ├── UserDetailModal.tsx           # User detail view/actions
│   └── UserStatusBadge.tsx           # Status badge component
├── operators/
│   ├── OperatorsTable.tsx            # Operator list with pagination
│   ├── OperatorFilters.tsx           # Filter controls
│   ├── OperatorDetailModal.tsx       # Operator detail view/actions
│   ├── OperatorStatusBadge.tsx       # Status badge
│   ├── DocumentsViewer.tsx           # View verification documents
│   └── RevenueModal.tsx              # Operator revenue stats
├── treks/
│   ├── TreksTable.tsx                # Trek list
│   ├── TrekFilters.tsx               # Filter controls
│   ├── TrekDetailModal.tsx           # Trek detail view/actions
│   ├── TrekStatusBadge.tsx           # Status badge
│   └── TrekStatisticsModal.tsx       # Trek performance stats
├── offerings/
│   ├── OfferingsTable.tsx            # Offering list
│   ├── OfferingFilters.tsx           # Filter controls
│   └── OfferingDetailModal.tsx       # Offering detail view/actions
├── bookings/
│   ├── BookingsTable.tsx             # Booking list
│   ├── BookingFilters.tsx            # Filter controls
│   └── BookingDetailModal.tsx        # Booking detail view/actions
├── reviews/
│   ├── ReviewsTable.tsx              # Review list
│   ├── ReviewFilters.tsx             # Filter controls
│   └── ReviewDetailModal.tsx         # Review detail view/actions
├── payouts/
│   ├── PayoutsTable.tsx              # Payout list
│   ├── PayoutFilters.tsx             # Filter controls
│   ├── PayoutDetailModal.tsx         # Payout detail view/actions
│   └── PayoutStatisticsModal.tsx     # Payout analytics
└── common/
    ├── StatusBadge.tsx               # Generic status badge
    ├── ActionButtons.tsx             # Approve/Reject/Suspend buttons
    └── ConfirmAction.tsx             # Confirmation modal wrapper
```

### Pages Layer (`app/admin/`)
Modular page structure mirroring components:

```
admin/
├── layout.tsx                        # Admin layout with sidebar & nav
├── page.tsx                          # Dashboard homepage
├── users/
│   └── page.tsx                      # User management page
├── operators/
│   ├── page.tsx                      # Operators list page
│   └── [id]/
│       └── page.tsx                  # Operator detail page
├── treks/
│   ├── page.tsx                      # Treks list page
│   └── [id]/
│       └── page.tsx                  # Trek detail page
├── offerings/
│   └── page.tsx                      # Offerings list page
├── bookings/
│   └── page.tsx                      # Bookings list page
├── reviews/
│   └── page.tsx                      # Reviews management page
└── payouts/
    └── page.tsx                      # Payouts management page
```

---

## 2. Design System & UI Standards

### Admin-Specific Design Tokens
- **Primary Action**: `#2F6F4E` (green for approval/action)
- **Danger Action**: `#DC2626` (red for reject/delete)
- **Warning**: `#F59E0B` (amber for pending/suspend)
- **Success**: `#10B981` (green for approved)
- **Info**: `#3B82F6` (blue for info/details)
- **Neutral**: `#6B7280` (for secondary text)

### Status Badge Colors
```typescript
const statusColors = {
  approved: '#10B981',      // Green - success state
  pending: '#F59E0B',       // Amber - awaiting action
  rejected: '#DC2626',      // Red - failed/denied
  suspended: '#EF4444',     // Red - inactive
  active: '#10B981',        // Green - active
  inactive: '#9CA3AF',      // Gray - disabled
  completed: '#10B981',     // Green - done
  confirmed: '#3B82F6',     // Blue - confirmed
  cancelled: '#6B7280',     // Gray - cancelled
};
```

### Table & List Standards
- Pagination: 10/25/50 items per page
- Sortable columns with visual indicators
- Row actions: View, Edit, Approve, Reject, Suspend, Delete
- Bulk actions with select-all checkbox
- Empty states with helpful messaging
- Loading skeletons for smooth UX

### Modal & Dialog Standards
- Confirmation dialogs for destructive actions
- Detail modals with tabbed views (info, documents, statistics)
- Form modals with validation
- Success/error toast notifications
- Keyboard shortcuts (Esc to close)

---

## 3. Data Flow & State Management

### Query-Based Approach (Using React Query/SWR patterns)
```typescript
// Hook returns: { data, isLoading, error, refetch, isValidating }
const { data: users, isLoading, error, refetch } = useAdminUsers({
  page: 1,
  limit: 10,
  role: 'traveller',
  isActive: true,
  search: 'john',
});

// Mutation hooks
const { mutate: updateUserStatus, isPending } = useMutation(
  (payload) => adminService.users.updateStatus(userId, payload),
  { onSuccess: () => refetch() }
);
```

### Caching Strategy
- Dashboard metrics: 30s revalidation
- List endpoints: 60s revalidation
- Detail pages: 5m revalidation
- Mutations trigger refetch of affected list

---

## 4. Key Features & Capabilities

### Dashboard Page
- **KPI Cards**: Total users, operators, treks, bookings, revenue
- **Charts**: Monthly revenue trend, booking status distribution
- **Pending Approvals**: Quick action widget for pending items
- **Recent Activities**: Feed of latest system activities
- **Platform Health**: Performance metrics

### User Management
- List with pagination, search, role filter
- Bulk status updates (activate/deactivate)
- Reset password action
- View activity log (bookings, reviews)
- Soft delete or hard delete option

### Operator Management
- List with status filters (pending/approved/suspended)
- Verification workflow (approve/reject/verify documents)
- View documents (ID, business license, etc)
- Revenue statistics (monthly breakdown, total payouts)
- Suspend/reactive functionality
- Complete profile deletion

### Trek Management
- List with status and difficulty filters
- Approval workflow (approve/reject/publish)
- Edit trek information
- View offerings and dates
- Performance statistics (bookings, revenue, rating)
- Delete option

### Offering Management
- List with status and trek filters
- Quick status toggle (active/paused/draft)
- View available dates and inventory
- Performance metrics

### Booking Management
- List with status filters
- Status updates (confirm, cancel, complete)
- View customer and payment details
- Analytics dashboard

### Review Management
- List with visibility and verification filters
- Approve/reject review verification
- Hide/show reviews (moderation)
- Delete inappropriate reviews

### Payout Management
- List with period filters
- Status updates (pending, processing, completed)
- Process payout action
- Revenue analytics by operator

---

## 5. Implementation Phases

### Phase 1: Service & Hooks Foundation
1. Create `admin.service.ts` with all 45+ endpoints
2. Implement all admin hooks with proper typing
3. Add error handling and loading states

### Phase 2: Core UI Components
1. Sidebar, Header, Layout
2. Status badges and action buttons
3. Filter controls and search
4. Modals for detail views and actions

### Phase 3: Page Implementation
1. Dashboard with metrics and charts
2. User management pages
3. Operator management pages
4. Trek management pages

### Phase 4: Remaining Sections
1. Offering, booking, review pages
2. Payout management
3. Integration with auth system

### Phase 5: Polish & Optimization
1. Error boundaries
2. Loading skeletons
3. Toast notifications
4. Responsive design
5. Accessibility improvements

---

## 6. Type Definitions

Located in `app/lib/api/types/admin.types.ts`:
```typescript
// Dashboard
interface AdminDashboard {
  totalUsers: number;
  activeUsers: number;
  totalOperators: number;
  approvedOperators: number;
  pendingOperators: number;
  // ... all other metrics
}

// User
interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'traveller' | 'operator' | 'admin';
  isActive: boolean;
  createdAt: string;
  // ... other fields
}

// Operator, Trek, Offering, Booking, Review, Payout
// (Following similar structure)

// Query Params
interface UserListQuery {
  page?: number;
  limit?: number;
  role?: string;
  isActive?: boolean;
  search?: string;
}

// Mutation Payloads
interface UpdateUserStatusPayload {
  status: 'active' | 'inactive';
  reason?: string;
}
```

---

## 7. Copilot Compliance Checklist

- ✅ Use existing shared components from `app/components/ui`
- ✅ Material UI icons exclusively
- ✅ Modular, composable components
- ✅ Separation of concerns (service/hooks/components)
- ✅ Consistent theme and styling
- ✅ Semantic HTML and accessibility
- ✅ Proper TypeScript typing
- ✅ Error handling and loading states
- ✅ Mobile responsiveness
- ✅ No unnecessary re-renders

---

## 8. Testing & Validation

### Build Checks
- TypeScript compilation
- No type errors
- All imports resolved

### Functional Testing
- API calls with proper authentication
- Filter and pagination
- CRUD operations
- Status transitions
- Error handling

### UX Testing
- Loading states visible
- Error messages clear
- Modals work properly
- Mobile responsiveness
- Keyboard navigation

