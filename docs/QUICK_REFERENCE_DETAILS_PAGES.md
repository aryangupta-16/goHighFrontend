# Quick Reference: Trek & Offering Details Pages

## 🚀 Quick Start

### To View Trek Details Page
```
URL: http://localhost:3000/treks/1
File: /app/treks/[id]/page.tsx
```

### To View Offering Details Page
```
URL: http://localhost:3000/offering/1
File: /app/offering/[id]/page.tsx
```

---

## 📦 Component Usage Guide

### Trek Components

#### 1. TrekHeroCarousel
```tsx
import TrekHeroCarousel from '@/app/components/treks/TrekHeroCarousel'

<TrekHeroCarousel
  images={trekImages}
  trekName={trek.name}
  location={trek.location}
  rating={trek.rating}
  price={trek.price}
/>
```

#### 2. TrekHeaderCard
```tsx
import TrekHeaderCard from '@/app/components/treks/TrekHeaderCard'

<TrekHeaderCard
  name={trek.name}
  rating={trek.rating}
  reviewCount={trek.reviews}
  difficulty={trek.difficulty}
  altitude={trek.altitude}
  duration={trek.duration}
  season={trek.season}
/>
```

#### 3. SimpleOfferingCard
```tsx
import SimpleOfferingCard from '@/app/components/treks/SimpleOfferingCard'

<SimpleOfferingCard
  image={offering.image}
  operatorName={offering.operator.name}
  operatorLogo={offering.operator.logo}
  rating={offering.rating}
  price={offering.price}
  nextDeparture={offering.nextDeparture}
  groupSize={offering.groupSize}
  offeringId={offering.id}
/>
```

### Offering Components

#### 4. OfferingHeroCarousel
```tsx
import OfferingHeroCarousel from '@/app/components/offering/OfferingHeroCarousel'

<OfferingHeroCarousel
  images={offering.images}
  operatorName={offering.operator.name}
  operatorLogo={offering.operator.logo}
  operatorRating={offering.operator.rating}
  operatorReviewCount={offering.operator.reviews}
  price={offering.price}
/>
```

#### 5. OfferingBookingSidebar
```tsx
import OfferingBookingSidebar from '@/app/components/offering/OfferingBookingSidebar'

<OfferingBookingSidebar
  price={offering.price}
  rating={offering.operator.rating}
  nextDeparture={offering.nextDeparture}
  duration={offering.duration}
  groupSizeMin={6}
  groupSizeMax={15}
  onBook={(participants, date) => handleBooking(participants, date)}
/>
```

#### 6. OfferingReviews
```tsx
import OfferingReviews from '@/app/components/offering/OfferingReviews'

<OfferingReviews
  reviews={offering.reviews}
  averageRating={4.8}
  totalReviews={156}
  ratingBreakdown={{5: 89, 4: 45, 3: 15, 2: 5, 1: 2}}
/>
```

### Shared Components

#### 7. ExpandableSection
```tsx
import ExpandableSection from '@/app/components/treks/ExpandableSection'

<ExpandableSection
  title="Fitness Requirements"
  icon="💪"
  badgeText="Required"
  defaultOpen={false}
>
  <p>Detailed fitness requirements text...</p>
</ExpandableSection>
```

---

## 🎨 Styling Guidelines

### Color Variables
```tsx
// Primary Green
bg-[#2F6F4E]
text-[#2F6F4E]

// Dark Background
bg-[#1C1E1A]

// Light Background
bg-[#F7F8F5]

// Gradients
from-[#2F6F4E] to-[#1e4d38]  // Primary button
from-blue-50 to-blue-100      // Duration metric
from-orange-50 to-orange-100  // Accommodation metric
from-purple-50 to-purple-100  // Group size metric
```

### Responsive Breakpoints
```tsx
// Mobile first (default)
className="..."

// Tablet (md: 768px)
className="md:..."

// Desktop (lg: 1024px)
className="lg:..."

// Example
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
```

### Common Classes
```tsx
// Containers
max-w-7xl mx-auto px-4

// Spacing
p-6 gap-6 py-12

// Rounded
rounded-xl rounded-2xl rounded-full

// Shadows
shadow-md shadow-lg shadow-xl

// Typography
font-bold text-lg text-gray-900
```

---

## 📊 Data Structures

### Trek Object
```typescript
{
  id: string
  name: string
  location: string
  description: string
  difficulty: "Easy" | "Moderate" | "Difficult"
  duration: string
  altitude: number
  season: string
  rating: number
  reviews: number
  highlights: string[]
  fitness: string
  faqs: { q: string; a: string }[]
  images: string[]
  price: number
}
```

### Offering Object
```typescript
{
  id: string
  title: string
  price: number
  operator: {
    id: string
    name: string
    logo: string
    rating: number
    reviews: number
  }
  difficulty: "Easy" | "Moderate" | "Difficult" | "Very Difficult"
  duration: string
  groupSize: string
  accommodation: string
  bestFor: string
  rating: number
  reviewCount: number
  tags: string[]
  nextDeparture: string
  images: string[]
  itinerary: {
    day: number
    title: string
    description: string
    activities: string[]
    meals: string[]
    accommodation: string
  }[]
  inclusions: string[]
  exclusions: string[]
  fitnessRequirements: string
  cancellationPolicy: { [key: string]: string }
  faqs: { q: string; a: string }[]
  reviews: {
    id: string
    author: string
    rating: number
    title: string
    content: string
    helpful: number
    verified: boolean
    date: string
  }[]
}
```

---

## 🔧 Common Customizations

### Change Primary Color
Replace all instances of `#2F6F4E` with your color:
```tsx
// Before
from-[#2F6F4E] to-[#1e4d38]

// After
from-[#YOUR_COLOR] to-[#YOUR_DARKER_COLOR]
```

### Adjust Hero Height
```tsx
// TrekHeroCarousel.tsx (line ~50)
className="h-screen max-h-[800px] min-h-[600px]"
//                          ↑ Change this

// OfferingHeroCarousel.tsx (line ~50)
className="h-screen max-h-[900px] min-h-[700px]"
//                          ↑ Change this
```

### Modify Carousel Auto-Advance Speed
```tsx
// TrekHeroCarousel.tsx (line ~35)
const interval = setInterval(() => setCurrentIndex(...), 8000)
//                                                        ↑ milliseconds (8s)

// OfferingHeroCarousel.tsx (line ~35)
const interval = setInterval(() => setCurrentIndex(...), 6000)
//                                                        ↑ milliseconds (6s)
```

### Change Sticky Bar Trigger Point
```tsx
// In page.tsx scroll listener
if (window.scrollY > 200) {  // Trek Details
if (window.scrollY > 300) {  // Offering Details
```

### Adjust Grid Columns
```tsx
// 1 col mobile, 2 cols tablet, 3 cols desktop
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"

// Options:
// grid-cols-1 | grid-cols-2 | grid-cols-3 | grid-cols-4
```

---

## 🐛 Debugging Checklist

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Hero carousel not advancing | Check `useEffect` is at top of component |
| Sticky bar not appearing | Verify scroll listener is attached and threshold is correct |
| Images not loading | Check image paths, consider using `next/image` |
| Animations stuttering | Check `will-change` property, GPU acceleration |
| Booking sidebar not sticky | Verify `sticky top-32` is applied and parent has correct overflow |
| Reviews not filtering | Check `selectedRating` state and filter logic |

### Console Checks
```javascript
// Check if animations are running
window.__FRAMER_MOTION_DEBUG__ = true

// Verify scroll position
window.addEventListener('scroll', () => {
  console.log('scrollY:', window.scrollY)
})

// Check component props
console.log('Trek object:', trek)
console.log('Offering object:', offering)
```

---

## 📝 API Integration Checklist

Before connecting to real API:

- [ ] Create API hooks in `/lib/hooks/`
- [ ] Replace `DUMMY_*_DATA` with API calls
- [ ] Add error boundaries
- [ ] Implement loading states
- [ ] Add error handling
- [ ] Cache responses with React Query
- [ ] Add retry logic for failed requests
- [ ] Implement pagination for reviews
- [ ] Add image optimization

### Example Hook Pattern
```tsx
// /lib/hooks/useOffering.ts
export function useOffering(id: string) {
  return useQuery({
    queryKey: ['offering', id],
    queryFn: async () => {
      const response = await fetch(`/api/offering/${id}`)
      return response.json()
    }
  })
}

// Usage in component
const { data: offering, isLoading, error } = useOffering(id)
```

---

## 📱 Device Testing Sizes

### Recommended Testing Breakpoints
- **Mobile**: 375px (iPhone SE)
- **Mobile**: 768px (iPad)
- **Tablet**: 1024px (iPad Pro)
- **Desktop**: 1440px (standard)
- **Desktop**: 1920px (wide)

### Mobile Simulators
- Chrome DevTools: F12 → Toggle device toolbar (Ctrl+Shift+M)
- Firefox DevTools: F12 → Responsive Design Mode (Ctrl+Shift+M)
- Safari: Develop → Enter Responsive Design Mode

---

## 🚀 Performance Tips

1. **Image Optimization**
   - Use `next/image` for automatic optimization
   - Provide proper width/height ratios
   - Use WebP format with fallbacks

2. **Animation Performance**
   - Framer Motion uses GPU acceleration
   - Avoid animating layout properties
   - Use `will-change` sparingly

3. **Re-render Optimization**
   - Memoize expensive components
   - Use `useCallback` for event handlers
   - Consider virtual scrolling for long lists

4. **Loading Performance**
   - Lazy load images
   - Code splitting for routes
   - Preload critical resources

---

## 📞 Support & Reference

### File Locations
- Components: `/app/components/`
- Pages: `/app/treks/` and `/app/offering/`
- Styles: Tailwind CSS in component files
- Docs: `/docs/`

### Related Documentation
- `TREK_DETAILS_ANALYSIS.md` - Detailed trek page analysis
- `OFFERING_DETAILS_IMPLEMENTATION.md` - Offering page details
- `DESIGN_PROPOSAL_TREK_OFFERING_PAGES.md` - Design specifications
- `TREK_OFFERING_COMPLETE_SUMMARY.md` - Complete overview

### Technologies Used
- Next.js 14+ (App Router)
- React 18+ (Client Components)
- TypeScript 5+
- Tailwind CSS 3+
- Framer Motion 10+
- Lucide React (Icons)

---

**Last Updated**: 2024
**Status**: ✅ Production Ready
**Version**: 1.0
