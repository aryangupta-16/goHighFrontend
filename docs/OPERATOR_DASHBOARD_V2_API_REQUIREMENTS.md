# Operator Dashboard V2 - API Requirements

## Overview

This document outlines the API requirements for the new Operator Dashboard V2. The dashboard needs real-time data for statistics cards and upcoming departures management.

## Current API Status

### ✅ Already Available

- **GET /operator/dashboard** - Returns basic dashboard statistics

Current response structure:

```typescript
{
  totalBookings: number
  totalRevenue: number
  totalOfferings: number
  activeOfferings: number
  totalReviews: number
  averageRating: number
  topTreks: Array<{
    trekTitle: string
    bookingCount: number
    revenue: number
  }>
  upcomingDepartures: Array<{
    date: string
    trekTitle: string
    bookedSeats: number
    totalSeats: number
  }>
}
```

---

## 🔴 Required New APIs

### 1. Enhanced Dashboard Statistics

**Endpoint:** `GET /operator/dashboard/stats`

**Purpose:** Get comprehensive dashboard statistics with month-over-month changes

**Required Response:**

```typescript
{
  totalBookings: number
  bookingsChange: number // % change from last month (e.g., 12.5 for +12.5%)

  upcomingTreks: number // Count of upcoming trek departures
  treksChange: number // % change from last month

  revenueThisMonth: number // Revenue for current month in rupees
  revenueChange: number // % change from last month

  totalTrekkers: number // Total unique trekkers served
  trekkersChange: number // % change from last month

  // Additional useful metrics
  monthlyRevenue: Array<{
    month: string // "2026-01", "2026-02", etc.
    revenue: number
    bookings: number
  }>

  popularTreks: Array<{
    trekId: string
    trekTitle: string
    location: string
    bookingCount: number
    revenue: number
  }>
}
```

---

### 2. Upcoming Departures with Full Details

**Endpoint:** `GET /operator/departures/upcoming`

**Purpose:** Get detailed information about upcoming trek departures for batch management

**Query Parameters:**

- `page` (number, optional): Page number for pagination (default: 1)
- `limit` (number, optional): Items per page (default: 10)
- `days` (number, optional): Look ahead days (default: 60)
- `status` (string, optional): Filter by status - "confirmed" | "filling" | "cancelled"
- `sortBy` (string, optional): Sort field - "departureDate" | "bookedSeats" | "revenue"
- `sortOrder` (string, optional): "asc" | "desc"

**Required Response:**

```typescript
{
  data: Array<{
    // Offering Date Info
    id: string // Offering Date ID
    offeringId: string
    departureDate: string // ISO date string

    // Trek Details
    trekId: string
    trekTitle: string
    location: string
    duration: number // in days
    difficulty: 'easy' | 'moderate' | 'hard' | 'expert'

    // Capacity Info
    totalSeats: number
    bookedSeats: number
    availableSeats: number

    // Financial Info
    pricePerPerson: number
    totalRevenue: number // bookedSeats * pricePerPerson

    // Team Assignment
    leadGuide: string | null
    assistantGuides: string[]

    // Status
    status: 'confirmed' | 'filling' | 'cancelled'
    isConfirmed: boolean // true if minimum seats requirement met

    // Trekker Details (summary)
    trekkers: Array<{
      id: string
      name: string
      email: string
      phone: string
      bookingId: string
      paymentStatus: 'pending' | 'partial' | 'completed'
    }>

    // Timestamps
    createdAt: string
    updatedAt: string
  }>

  pagination: {
    total: number
    page: number
    limit: number
    totalPages: number
  }
}
```

---

### 3. Single Departure Details

**Endpoint:** `GET /operator/departures/:departureId`

**Purpose:** Get complete details for a specific departure batch

**Required Response:**

```typescript
{
  // Same structure as single item in upcoming departures array
  // Plus additional details:

  itinerary: Array<{
    day: number
    title: string
    description: string
  }>

  inclusions: string[]
  exclusions: string[]

  equipment: Array<{
    item: string
    providedByOperator: boolean
    mandatory: boolean
  }>

  bookings: Array<{
    id: string
    bookingDate: string
    trekker: {
      id: string
      name: string
      email: string
      phone: string
      age: number
      emergencyContact: {
        name: string
        phone: string
        relationship: string
      }
    }
    paymentStatus: "pending" | "partial" | "completed"
    amountPaid: number
    amountPending: number
    totalAmount: number
  }>
}
```

---

### 4. Update Departure Status

**Endpoint:** `PATCH /operator/departures/:departureId/status`

**Purpose:** Update the status of a departure (confirm, cancel, etc.)

**Request Body:**

```typescript
{
  status: "confirmed" | "cancelled"
  reason?: string  // Required if status is "cancelled"
  notifyTrekkers?: boolean  // Send email notifications (default: true)
}
```

**Response:**

```typescript
{
  message: string
  departure: {
    id: string
    status: string
    updatedAt: string
  }
}
```

---

### 5. Assign Team to Departure

**Endpoint:** `PATCH /operator/departures/:departureId/team`

**Purpose:** Assign guides and support staff to a departure

**Request Body:**

```typescript
{
  leadGuide: string  // Guide/Staff ID
  assistantGuides: string[]  // Array of Guide/Staff IDs
}
```

**Response:**

```typescript
{
  message: string
  departure: {
    id: string
    leadGuide: string
    assistantGuides: string[]
    updatedAt: string
  }
}
```

---

### 6. Analytics Data (for future charts)

**Endpoint:** `GET /operator/analytics`

**Purpose:** Get comprehensive analytics data for charts

**Query Parameters:**

- `startDate` (string): ISO date string
- `endDate` (string): ISO date string
- `granularity` (string): "day" | "week" | "month"

**Required Response:**

```typescript
{
  // Revenue trend
  revenueTrend: Array<{
    date: string
    revenue: number
    bookings: number
    trekkers: number
  }>

  // Trek performance
  trekPerformance: Array<{
    trekId: string
    trekTitle: string
    bookings: number
    revenue: number
    averageRating: number
    occupancyRate: number  // % of seats filled
  }>

  // Booking sources
  bookingSources: {
    direct: number
    organic: number
    referral: number
    social: number
  }

  // Customer demographics
  demographics: {
    ageGroups: {
      "18-25": number
      "26-35": number
      "36-45": number
      "46-55": number
      "56+": number
    }
    genderDistribution: {
      male: number
      female: number
      other: number
    }
  }

  // Seasonal trends
  seasonalTrends: Array<{
    month: string
    bookings: number
    revenue: number
    popularTreks: string[]
  }>
}
```

---

## Database Schema Recommendations

### Required Tables/Collections

1. **offering_dates**
   - Add fields: `lead_guide_id`, `assistant_guide_ids[]`, `status`, `confirmed_at`

2. **staff/guides** (new table if not exists)
   - `id`, `operator_id`, `name`, `role`, `email`, `phone`, `certifications[]`, `active`

3. **dashboard_stats_cache** (optional, for performance)
   - Pre-calculated statistics with timestamps
   - Updated via cron job or on-demand

---

## Performance Considerations

1. **Caching:** Dashboard stats should be cached with 5-15 minute TTL
2. **Pagination:** All list endpoints must support pagination
3. **Indexing:** Index on `operator_id`, `departureDate`, `status` for fast queries
4. **Aggregation:** Use database aggregation pipelines for statistics calculation

---

## Security Requirements

1. All endpoints require operator authentication (Bearer token)
2. Operators can only access their own data
3. Role-based access: Only active/verified operators can access these endpoints
4. Rate limiting: Max 100 requests per minute per operator

---

## Implementation Priority

### Phase 1 (High Priority)

- ✅ Enhanced Dashboard Statistics API
- ✅ Upcoming Departures API with full details

### Phase 2 (Medium Priority)

- Update Departure Status API
- Assign Team to Departure API
- Single Departure Details API

### Phase 3 (Low Priority - Future Enhancement)

- Analytics API for charts
- Advanced filtering and search
- Real-time notifications

---

## Testing Data Requirements

Please provide test data with:

- 5-10 operators with different booking volumes
- 20-30 upcoming departures per operator
- Varying booking completion rates (20% to 100%)
- Different trek types and locations
- Historical data for at least 6 months for trend analysis

---

## Questions for Backend Team

1. Do we have a `staff/guides` table already or should we use a reference field?
2. What's the preferred method for calculating month-over-month changes?
3. Should we implement WebSocket for real-time updates or stick to polling?
4. Do we need multi-currency support or INR only?
5. Should cancelled departures be soft-deleted or archived?

---

## Frontend Integration Notes

The OperatorDashboardV2 component is ready with:

- Dummy data matching the required structure
- Responsive design for all screen sizes
- Animations and loading states
- Error handling placeholders

Once APIs are ready, we'll integrate using React Query hooks similar to existing patterns in:

- `/app/lib/hooks/operators/useOperators.ts`
- `/app/lib/api/services/operator.service.ts`
