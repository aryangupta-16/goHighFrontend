# Operator Analytics Dashboard API Requirements

This document outlines the backend API endpoints required for the Operator Analytics Dashboard.

## Overview

The analytics dashboard requires 4 API endpoints to provide:

- Weekly revenue trends
- Weekly booking trends (overall and per-trek)
- Revenue breakdown by trek
- Seat occupancy metrics by trek and month

---

## API Endpoints

### 1. GET /api/operator/analytics/revenue/weekly

Get weekly revenue data for the operator.

**Endpoint:**

```
GET /api/operator/analytics/revenue/weekly?weeks=12
```

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `weeks` | integer | No | 12 | Number of weeks to retrieve |

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "week": "Jan 1-7",
      "weekStart": "2026-01-01",
      "weekEnd": "2026-01-07",
      "revenue": 45000,
      "previousWeekRevenue": 42000
    },
    {
      "week": "Jan 8-14",
      "weekStart": "2026-01-08",
      "weekEnd": "2026-01-14",
      "revenue": 52000,
      "previousWeekRevenue": 45000
    }
  ]
}
```

**Response Fields:**

- `week` (string): Human-readable week range label
- `weekStart` (string): ISO date of week start
- `weekEnd` (string): ISO date of week end
- `revenue` (number): Total revenue for the week in INR
- `previousWeekRevenue` (number, optional): Previous week's revenue for % change calculation

---

### 2. GET /api/operator/analytics/bookings/weekly

Get weekly bookings data, optionally filtered by trek.

**Endpoint:**

```
GET /api/operator/analytics/bookings/weekly?weeks=12&trekId=trek_123
```

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `weeks` | integer | No | 12 | Number of weeks to retrieve |
| `trekId` | string | No | - | Filter by specific trek ID (omit for all treks) |

**Response:**

```json
{
  "success": true,
  "data": {
    "bookings": [
      {
        "week": "Jan 1-7",
        "weekStart": "2026-01-01",
        "weekEnd": "2026-01-07",
        "bookings": 12,
        "trekId": "trek_123",
        "trekName": "Kedarkantha Peak Trek"
      },
      {
        "week": "Jan 8-14",
        "weekStart": "2026-01-08",
        "weekEnd": "2026-01-14",
        "bookings": 15,
        "trekId": "trek_123",
        "trekName": "Kedarkantha Peak Trek"
      }
    ]
  }
}
```

**Response Fields:**

- `week` (string): Human-readable week range label
- `weekStart` (string): ISO date of week start
- `weekEnd` (string): ISO date of week end
- `bookings` (number): Number of bookings for the week
- `trekId` (string, optional): Trek ID if filtered by trek
- `trekName` (string, optional): Trek name if filtered by trek

---

### 3. GET /api/operator/analytics/revenue/by-trek

Get revenue breakdown by trek, showing top performers.

**Endpoint:**

```
GET /api/operator/analytics/revenue/by-trek?limit=5&period=all
```

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `limit` | integer | No | 5 | Number of top treks to return |
| `period` | string | No | all | Time period: `all`, `month`, `quarter`, `year` |

**Response:**

```json
{
  "success": true,
  "data": [
    {
      "trekId": "trek_123",
      "trekName": "Kedarkantha Peak",
      "revenue": 245000,
      "bookingsCount": 85
    },
    {
      "trekId": "trek_124",
      "trekName": "Hampta Pass",
      "revenue": 198000,
      "bookingsCount": 72
    },
    {
      "trekId": "trek_125",
      "trekName": "Valley of Flowers",
      "revenue": 156000,
      "bookingsCount": 58
    }
  ]
}
```

**Response Fields:**

- `trekId` (string): Unique trek identifier
- `trekName` (string): Trek display name
- `revenue` (number): Total revenue in INR
- `bookingsCount` (number, optional): Number of bookings contributing to revenue

**Note:** Results should be sorted by revenue in descending order.

---

### 4. GET /api/operator/analytics/occupancy

Get seat occupancy data by trek for a specific month.

**Endpoint:**

```
GET /api/operator/analytics/occupancy?month=2026-01
```

**Query Parameters:**
| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `month` | string | Yes | - | Month in YYYY-MM format |

**Response:**

```json
{
  "success": true,
  "data": {
    "month": "2026-01",
    "monthName": "January",
    "treks": [
      {
        "trekId": "trek_123",
        "trekName": "Kedarkantha Peak",
        "totalSeats": 120,
        "filledSeats": 108,
        "occupancy": 90,
        "availableSeats": 12
      },
      {
        "trekId": "trek_124",
        "trekName": "Hampta Pass Circuit",
        "totalSeats": 100,
        "filledSeats": 85,
        "occupancy": 85,
        "availableSeats": 15
      }
    ]
  }
}
```

**Response Fields:**

- `month` (string): Month in YYYY-MM format
- `monthName` (string): Human-readable month name
- `treks` (array): List of treks with occupancy data
  - `trekId` (string): Unique trek identifier
  - `trekName` (string): Trek display name
  - `totalSeats` (number): Total available seats for the month
  - `filledSeats` (number): Number of booked seats
  - `occupancy` (number): Occupancy percentage (0-100)
  - `availableSeats` (number): Remaining available seats

**Note:** Results should be sorted by occupancy in descending order.

---

## Implementation Notes

### Date Handling

- **Week Boundaries**: Calculate weeks starting Monday (or Sunday based on locale preference)
- **Time Zones**: Use IST (Indian Standard Time, UTC+5:30) for all date calculations
- **Week Labels**: Format as "MMM D-D" (e.g., "Jan 1-7")

### Performance Considerations

- **Caching**: Analytics data can be cached for 5-15 minutes as it doesn't require real-time updates
- **Database Queries**: Use aggregation queries for efficiency
- **Indexing**: Ensure proper indexes on `createdAt`, `operatorId`, `trekId` fields

### Data Aggregation

- **Revenue**: Sum of all confirmed booking amounts (exclude cancelled bookings)
- **Bookings Count**: Count of confirmed bookings only
- **Occupancy**: Based on total seats in offerings vs. booked seats for the month

### Validation

- **Month Format**: Validate YYYY-MM format for occupancy endpoint
- **Week Count**: Limit weeks parameter to reasonable range (1-52)
- **Trek ID**: Verify trek belongs to authenticated operator

### Data Ownership

- Always filter queries by `operatorId` from authenticated user
- Prevent cross-operator data access
- Validate trek ownership before applying filters

---

## Example Use Cases

### Dashboard Initial Load

```
1. GET /api/operator/treks?active=true
2. GET /api/operator/analytics/revenue/weekly?weeks=12
3. GET /api/operator/analytics/bookings/weekly?weeks=12
4. GET /api/operator/analytics/revenue/by-trek?limit=5
5. GET /api/operator/analytics/occupancy?month=2026-01
```

### Trek Filter Change (Bookings Chart)

```
GET /api/operator/analytics/bookings/weekly?weeks=12&trekId=trek_123
```

### Month Filter Change (Occupancy Chart)

```
GET /api/operator/analytics/occupancy?month=2026-02
```

---

## TypeScript Interfaces

```typescript
// Weekly Revenue
interface WeeklyRevenueData {
  week: string
  weekStart: string
  weekEnd: string
  revenue: number
  previousWeekRevenue?: number
}

// Weekly Bookings
interface WeeklyBookingsData {
  week: string
  weekStart: string
  weekEnd: string
  bookings: number
  trekId?: string
  trekName?: string
}

// Trek Revenue
interface TrekRevenueData {
  trekId: string
  trekName: string
  revenue: number
  bookingsCount?: number
}

// Seat Occupancy
interface SeatOccupancyData {
  month: string
  monthName: string
  treks: {
    trekId: string
    trekName: string
    totalSeats: number
    filledSeats: number
    occupancy: number
    availableSeats: number
  }[]
}
```
