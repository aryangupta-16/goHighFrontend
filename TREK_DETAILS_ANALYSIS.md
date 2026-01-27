# Trek Details Page Analysis

## File Location
- **Main Component**: [app/treks/[id]/page.tsx](app/treks/[id]/page.tsx)

## Overview
The Trek Details Page is a comprehensive, dynamic single-trek view that displays all information about a trek and its available operator offerings. It uses modern React patterns, server-side data fetching, and smooth animations.

---

## Architecture & Data Flow

### 1. **Page Structure**
```
TrekDetailPage (Dynamic Route: /treks/[id])
├── TrekImageGallery (hero section with carousel)
├── Trek Overview Section
│   ├── Breadcrumb Navigation
│   ├── Title & Quick Info Card
│   └── Quick Stats Grid (Duration, Difficulty, Altitude, Best Season)
├── About the Trek Section
│   ├── Description
│   ├── Highlights
│   └── Metadata (Trek Type, Experience Style, Tags)
├── Key Facts Section
│   └── 4-Column Icon Grid (Altitude, Duration, Months, Fitness)
├── Available Operators Section
│   └── OperatorOfferingCard (expandable, repeating)
├── Reviews Section
│   └── Review Cards (first 5 reviews)
└── BookingModal (hidden, triggered by CTA)
```

### 2. **Data Dependencies**

#### Primary Data Fetches:
| Hook | Purpose | Endpoint |
|------|---------|----------|
| `useTrek(id)` | Fetch single trek details | `GET /treks/:id` |
| `useOfferingsByTrek(id)` | Get all operator offerings for trek | `GET /offerings/trek/:id` |
| `useReviewsByTrek(id)` | Fetch trek reviews | `GET /reviews/trek/:id` |
| `useTrekImages(id, {limit: 100})` | Get operator-uploaded images | Custom hook for offering images |

#### Secondary Data Fetches (within child components):
- `useOfferingDates(offeringId)` - Fetched in `OperatorOfferingCard`
- `useOfferingImages(offeringId, {limit: 50})` - Fetched in `OperatorOfferingCard`

### 3. **Key Data Types**

```typescript
// Trek Data Structure
interface Trek {
  id: string
  title: string
  location: string
  duration: string
  difficulty: string              // 'easy', 'moderate', 'hard'
  altitude: number                // in feet
  mainImage: string
  description: string
  status: 'approved'
  createdAt: string
  updatedAt: string
  
  // Optional UI fields
  images?: string[]               // gallery images
  highlights?: string[]
  bestSeasons?: string[]
  trekType?: string[]
  tags?: string[]
  isPopular?: boolean
  experienceStyle?: string
}

// Offering Data Structure
interface Offering {
  id: string
  operatorId: string
  operatorName: string
  operatorLogo?: string
  price: number
  rating?: number
  reviewCount?: number
  trekLocation?: string
  inclusions?: string[]
  exclusions?: string[]
  groupSize?: { min: number; max: number }
  stayType?: string
  cancellationPolicy?: string
  itinerary?: {
    [day: number]: {
      title: string
      description: string
      activities: string[]
    }
  }
}

// Review Data Structure
interface Review {
  id: string
  userName: string
  rating: number               // 1-5
  comment?: string
  createdAt: string
  operatorResponse?: string
}
```

---

## Component Details

### Main Component Logic (`TrekDetailPage`)

#### State Management:
```typescript
const [expandedOperatorId, setExpandedOperatorId] = useState<string | null>(null)
const [bookingModalOpen, setBookingModalOpen] = useState(false)
const [selectedOffering, setSelectedOffering] = useState<any>(null)
```

#### Error Handling:
- **Loading State**: Spinner displayed while `trekLoading` is true
- **Not Found**: Calls `notFound()` if trek doesn't exist
- **No Operators**: Shows fallback message when `operatorOfferings.length === 0`

#### Data Access Helpers:
```typescript
getImages()              // Get trek images or fallback to mainImage
getIsPopular()           // Check isPopular flag
getBestSeasons()         // Get array of best seasons
getHighlights()          // Get highlights array
getTrekType()            // Get trek type array
getExperienceStyle()     // Get single experience style
getTags()                // Get tags array (first 2 displayed)
```

These helpers ensure compatibility between API data and mock data structures.

---

## UI/UX Components

### 1. **TrekImageGallery**
- **Type**: Hero carousel with navigation
- **Features**:
  - Combines trek images + operator-uploaded images
  - Image switching with prev/next buttons
  - Gradient overlay for text readability
  - Operator image captions & attribution
  - Responsive height (60vh, min 400px)
- **Images Source**:
  - Trek images: `trek.images[]` or fallback to `mainImage`
  - Operator images: `trekImagesData.images[]`

### 2. **Trek Overview Section**
- **Card Style**: White rounded container with shadow
- **Content**:
  - Breadcrumb: Home > Treks > Trek Title
  - Title with "Popular" badge (if applicable)
  - Location with map pin icon
  - 4-column stats grid (Duration, Difficulty, Altitude, Best Season)

### 3. **About the Trek**
- **Animated Entry**: `opacity 0→1, y: 20→0` over 0.5s
- **Content**:
  - Full description text
  - Highlights (with ✓ checkmarks)
  - 3-column metadata grid:
    - Trek Type (badges)
    - Experience Style (single badge)
    - Tags (first 2 shown as badges)

### 4. **Key Facts Section**
- **Grid Layout**: 4 columns on desktop, responsive on mobile
- **Content**: Icon + label + value pairs
  - Max Altitude with star icon
  - Duration with clock icon
  - Best Months with cloud icon
  - Fitness Level with lightning icon
- **Icons**: Custom SVG from Heroicons

### 5. **Available Operators Section**
- **Title**: "Available Operators" with count
- **Content**: List of `OperatorOfferingCard` components
- **Fallback**: "No operators available yet" message with icon

### 6. **Reviews Section**
- **Conditional**: Only shows if `reviews.length > 0`
- **Display**: First 5 reviews max
- **Content per review**:
  - Username
  - Date formatted as "DD Mon YYYY"
  - 5-star rating display
  - Review comment
  - Operator response (if available) with green accent border

---

## Child Component: OperatorOfferingCard

### Features:
- **Expandable**: Toggle detailed view with `onToggle()`
- **Data Loading**: Fetches dates and images separately
- **Interactive**: "Book Now" button triggers booking flow
- **Content Sections**:
  - Operator info (logo, name, rating)
  - Price display
  - Next available date
  - Images carousel
  - Inclusions/Exclusions
  - Group size info
  - Stay type
  - Itinerary (day-by-day)
  - Cancellation policy

---

## State & Interaction Flow

### User Interactions:
1. **Toggle Operator Details**
   ```typescript
   handleToggleOperator(operatorId) 
   → setExpandedOperatorId(operatorId === current ? null : operatorId)
   ```

2. **Book Trek Offering**
   ```typescript
   handleBookNow(offering)
   → setSelectedOffering(offering)
   → setBookingModalOpen(true)
   ```

3. **Close Booking Modal**
   ```typescript
   BookingModal onClose
   → setBookingModalOpen(false)
   ```

### Modal Context:
The `BookingModal` receives:
- `offeringId`: Unique offering identifier
- `offeringPrice`: Price per person
- `trekTitle`: Trek name
- `operatorName`: Offering operator
- `selectedDate`: Pre-selected departure date (if available)

---

## Styling & Theme

### Color Palette:
- **Primary Green**: `#2F6F4E` (buttons, icons, accents)
- **Text Dark**: `#1C1E1A` (headings, primary text)
- **Background**: `#F7F8F5` (page bg, neutral cards)
- **Border/Divider**: `#E5E7EB` (subtle borders)
- **Accent**: Yellow/orange gradient for "Popular" badge

### Typography:
- **Headings**: `font-bold` with sizes:
  - h1: `text-4xl`
  - h2: `text-2xl` or `text-3xl`
  - h3: `text-lg` or `text-xl`
- **Body**: `text-gray-700`, `text-gray-600` for secondary
- **Labels**: `text-sm` for small labels

### Spacing & Layout:
- **Container**: `max-w-7xl mx-auto px-4`
- **Section Spacing**: `mb-8`, `py-12`
- **Grid Gaps**: `gap-4`, `gap-6`
- **Card Styling**: `rounded-2xl shadow-lg p-8`

### Responsive:
- Mobile-first approach
- Breakpoints: `md:` (768px) and `lg:` (1024px)
- Grid changes: 2 cols → 3 cols → 4 cols
- Touch-friendly (no issues mentioned)

---

## Animations

### Framer Motion Usage:
1. **Image Gallery**: Fade transition on image change (0.5s)
2. **About Section**: 
   - Initial: `opacity: 0, y: 20`
   - Animate: `opacity: 1, y: 0`
   - Duration: 0.5s

3. **Key Facts Section**:
   - Same as About Section
   - Delay: 0.1s

4. **Available Operators Section**:
   - Same pattern
   - Delay: 0.2s

5. **Reviews Section**:
   - Same pattern
   - Delay: 0.3s

---

## Performance Considerations

### Data Fetching:
- ✅ Parallel queries: `useTrek`, `useOfferingsByTrek`, `useReviewsByTrek` fetch simultaneously
- ✅ Lazy loading: Offering dates/images fetched only in `OperatorOfferingCard`
- ✅ Cache keys: React Query manages deduplication

### Rendering:
- ⚠️ **Review Slice**: Only first 5 reviews rendered (`reviews.slice(0, 5)`)
- ✅ **Conditional Rendering**: Reviews section hidden if empty
- ⚠️ **No Memoization**: Components not memoized (fine for single page)

### Image Optimization:
- ✅ Next.js `Image` component with `fill` layout
- ✅ `quality={90}` for gallery images
- ✅ `priority={currentIndex === 0}` for first image
- ✅ Responsive sizes: `100vw`

---

## Potential Issues & Improvements

### Current Issues:

1. **Type Safety**
   - `offering` destructuring uses `any` type
   - Operator object created from offering data (not strict typing)
   - No null checks on nested offering properties

2. **Error Boundaries**
   - No fallback UI for failed API calls
   - Only loading and 404 states handled
   - Network errors show nothing to user

3. **Accessibility**
   - SVG icons lack `aria-label`
   - Image alt text depends on caption/title
   - No keyboard navigation hints for carousel

4. **Data Completeness**
   - Operator object created with hardcoded empty values (`email: '', specializations: []`)
   - Some offerings may not have all required fields

5. **Performance**
   - `trekImagesData` fetches up to 100 images (may be excessive)
   - No pagination for reviews (hardcoded 5)
   - Review rendering could be memoized

### Recommended Improvements:

```typescript
// 1. Strict typing for offerings
interface OfferingWithOperator extends Offering {
  operatorId: string
  operatorName: string
  operatorLogo?: string
}

// 2. Error boundary
if (trekError) {
  return <ErrorFallback message="Failed to load trek details" />
}

// 3. Accessibility
<svg aria-label="Location" className="w-5 h-5" />

// 4. Limit image fetching
const { data: trekImagesData } = useTrekImages(id, { limit: 20 })

// 5. Memoize review list
const ReviewsList = React.memo(({ reviews }) => ...)
```

---

## Integration Points

### External Dependencies:
- **Next.js**: `Link`, `notFound()`, dynamic routing
- **Framer Motion**: Animations (`motion`, `AnimatePresence`)
- **React Query**: Data fetching (`useQuery`)
- **Next.js Image**: Optimized image rendering
- **Custom Hooks**: `useTrek`, `useOfferingsByTrek`, `useReviewsByTrek`, `useTrekImages`
- **Custom Components**: `TrekImageGallery`, `OperatorOfferingCard`, `BookingModal`

### API Services:
- `trekService.getTrekById()`
- `offeringService.getOfferingsByTrek()`
- `reviewService.getReviewsByTrek()`
- `offeringImageService.getTrekImages()` (via hook)

---

## Summary Table

| Aspect | Details |
|--------|---------|
| **Route** | `/treks/[id]` |
| **Type** | Dynamic Single-Resource Page |
| **Primary Data** | Trek details, offerings, reviews |
| **Loading Time** | ~3-5s (depends on API) |
| **Interactive Elements** | Expand/collapse operators, book trek, view images |
| **Mobile Responsive** | ✅ Yes |
| **Accessibility** | ⚠️ Partial (icons lack labels) |
| **Error Handling** | ⚠️ Limited (404 only) |
| **Performance** | ✅ Good (parallel queries, lazy loading) |

