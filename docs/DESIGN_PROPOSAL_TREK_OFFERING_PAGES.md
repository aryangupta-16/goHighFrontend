# Trek & Offering Details Pages - Modern Design Proposal

## Executive Summary
This is a complete redesign moving from a simple expandable card system to a modern, professional-grade multi-page experience with two distinct views: **Trek Details Page** and **Offering Details Page**. The design follows SaaS/marketplace best practices with contextual navigation, advanced information architecture, and premium visual design.

---

## Design Philosophy

### Core Principles
1. **Hierarchy of Information**: Trek overview → specific offerings → booking details
2. **Progressive Disclosure**: Key info visible, expandable sections for deep dives
3. **High-Intent Actions**: Clear, purposeful CTAs that guide users through booking flow
4. **Professional Aesthetics**: Modern, clean design inspired by Booking.com, Airbnb, and ClassPass
5. **Mobile-First Responsive**: Works flawlessly from mobile to 4K displays
6. **Speed & Accessibility**: Optimized performance, semantic HTML, WCAG compliant

---

# PAGE 1: TREK DETAILS PAGE
**Route**: `/treks/[id]`

## Page Structure Overview

```
├── Hero Section (100vh)
│   └── Interactive Image Gallery with Hero Text Overlay
├── Trek Quick Info Bar (Sticky on scroll)
├── Main Content Container
│   ├── Trek Header Card
│   │   ├── Title, Rating, Review Count
│   │   └── Key Metrics Row
│   ├── Expandable Sections (Accordion Style)
│   │   ├── About the Trek
│   │   ├── Day-by-Day Itinerary
│   │   ├── Highlights & What's Included
│   │   ├── Fitness Requirements & Preparation
│   │   └── FAQs
│   └── Offerings Grid Section
│       ├── Filter/Sort Controls
│       └── Offering Cards (3-column grid)
│           └── "View Details" CTA → Offering Page
├── Related Treks Carousel
└── Footer
```

---

## Detailed Component Breakdowns

### 1. HERO SECTION
**Height**: 100vh (full viewport, min 500px)
**Type**: Full-width immersive image carousel

#### Visual Design:
- **Background**: Gradient overlay (120° angle, dark navy #001A2E to transparent #00000000)
- **Image**: High-quality trek photo with 90% opacity under overlay
- **Image Gallery Controls**:
  - Centered dots at bottom (showing current image index)
  - Corner prev/next buttons (top-right, rounded, semi-transparent white)
  - Subtle slide transitions (fade + slight zoom)
  
#### Text Overlay (Centered on image):
```
Position: Center of screen
- Trek Title (h1, 56px, white, bold)
- Location subtitle with location icon (20px, white, 70% opacity)
- Rating badge (if applicable) with gold star icon
  "⭐ 4.8 (234 reviews)"
```

#### Floating Action:
- "Start Booking" button (bottom-right corner)
  - Style: Filled button, `#2F6F4E`, white text, 56px height
  - Effect: Smooth scroll to offerings on click
  - Mobile: Fixed to bottom tab

#### Image Carousel Logic:
- Combine: trek primary images + operator-uploaded images from all offerings
- Auto-advance every 8 seconds (pause on hover)
- Keyboard navigation: left/right arrows
- Touch swipe support (mobile)

---

### 2. STICKY QUICK INFO BAR
**Display**: Shows on scroll past hero (position: sticky, top: 0)
**Behavior**: Slide down with smooth animation

```
┌─────────────────────────────────────────────────────────┐
│ Trek Icon  Trek Title    Difficulty  Duration  Reviews  │
│                                                  [Book] │
└─────────────────────────────────────────────────────────┘
```

**Details**:
- Height: 72px
- Background: White with box-shadow (0 4px 12px rgba(0,0,0,0.1))
- Left side: Trek icon (left-margin 24px) + title (16px font)
- Center: Three inline stats (no borders, spaced 40px apart)
- Right side: "Book Now" button (56px height, full-height)
- Z-index: 40 (above content, below modals)

---

### 3. TREK HEADER CARD
**Type**: White rounded card with light shadow

**Layout**:
```
┌───────────────────────────────────────────────┐
│  Trek Title (h2, 40px)                        │
│  ⭐ 4.8 (234 Reviews) | 🏆 Popular           │
│  📍 Location Name, Region, Country            │
│  ─────────────────────────────────────────── │
│  Duration    │ Difficulty │ Altitude │ Season │
│   6 Days    │    Hard    │ 14.2k ft │ Mar-May│
└───────────────────────────────────────────────┘
```

**Styling**:
- Background: White
- Border-radius: 16px
- Padding: 32px
- Shadow: 0 2px 8px rgba(0,0,0,0.08)
- Metric Row: Grid 4 columns (equal width), each cell has:
  - Light gray background (#F3F4F2)
  - Border-radius: 12px
  - Padding: 16px
  - Icon (24px, green #2F6F4E)
  - Label (12px, gray #6B7280)
  - Value (18px, bold, dark #1C1E1A)

---

### 4. EXPANDABLE SECTIONS (ACCORDION STYLE)

#### Design Pattern:
```
┌─────────────────────────────────────────────┐
│ ▼ About the Trek (18px, bold)  [12 reviews] │  ← Header clickable
│  ─────────────────────────────────────────  │
│  Trek description paragraph...               │  ← Animated expand
│  Lorem ipsum dolor sit amet...               │
│  ─────────────────────────────────────────  │
│ ▶ Day-by-Day Itinerary                      │
│ ▶ Highlights & What's Included              │
│ ▶ Fitness Requirements                      │
│ ▶ FAQs                                      │
└─────────────────────────────────────────────┘
```

#### Interaction:
- Click header to expand/collapse
- Only one section expanded at a time
- Smooth height animation (0.4s ease-out)
- Chevron icon rotates 180°
- Color change on hover: background from white to #F9FAFB

#### Section Content Details:

**A. About the Trek**
- Full description text (18px line-height 1.6)
- Bullet points with green checkmarks
- Embedded trek info blocks (gray cards with icons)

**B. Day-by-Day Itinerary**
- Vertical timeline style
- Each day has:
  ```
  Day 1: Base Camp to Camp A (1200m elevation)
  ├── Elevation: +1200m | Hiking: 6 hours
  ├── Accommodation: Mountain Hut
  └── Activities: Acclimatization hike, Scenic views
  ```
- Card style with light green left border (#2F6F4E, 4px)
- Expandable content per day if multiple paragraphs

**C. Highlights & What's Included**
- Two columns:
  - **Left**: Highlights (with icons, checkmarks)
  - **Right**: What's Included/Excluded (green/red icons)
- Card layout for each item
- Icons from Material UI or Heroicons

**D. Fitness Requirements & Preparation**
- Difficulty scale (visual bar, 1-5)
- Required fitness level description
- Training recommendations
- Physical requirements checklist
- Age/health considerations

**E. FAQs**
- Nested accordion style
- Question in bold, answer hidden
- Expand on click
- Max 5-7 FAQs per page (load more button if needed)

---

### 5. OFFERINGS GRID SECTION

#### Header:
```
─────────────────────────────────────────────
Available Operators & Pricing (h2, 32px)
Compare 6 verified operators offering this trek
[Filter Icon] Sort: Best Match ▼  [Grid/List Toggle]
─────────────────────────────────────────────
```

#### Filter Bar (Optional, collapsible on mobile):
- **Price Range**: Slider from min to max offering price
- **Duration**: Multi-select checkboxes (e.g., "6 days", "7 days")
- **Rating**: Star rating filter (4+, 4.5+)
- **Availability**: Date picker for specific month/dates
- **Group Size**: Slider (min/max people)

#### Offering Cards (3-column grid on desktop, 1 on mobile):
```
┌──────────────────────────────────────────┐
│  [Operator Logo] 40x40 top-left          │
│                                          │
│  [Hero Image - 300x200]                  │
│                                          │
│  Operator Name                    ⭐ 4.8 │
│  Price: ₹15,000 - ₹18,000 per person    │
│  Next Departure: March 15, 2026          │
│                                          │
│  Group Size: 6-15 | Duration: 6 days    │
│  ────────────────────────────────────── │
│  ✓ Meals Included                       │
│  ✓ Equipment Provided                   │
│  ✓ Experienced Guides                   │
│  [View Details] ────→ Offering Page     │
└──────────────────────────────────────────┘
```

#### Card Details:
- Background: White
- Border-radius: 12px
- Box-shadow: 0 1px 4px rgba(0,0,0,0.08)
- Hover effect: Shadow increases (0 4px 12px), y-translate up 4px
- Transition: 0.3s ease-out

#### CTA Button:
- Label: "View Details"
- Style: Outlined button (green border, transparent bg)
- Color on hover: Filled with green bg
- Size: Full-width on mobile, auto on desktop
- Click behavior: Navigate to `/offering/[offeringId]`

#### Empty State:
```
┌─────────────────────────┐
│   No operators yet      │
│   Check back soon       │
│  [Notify Me] button     │
└─────────────────────────┘
```

---

### 6. RELATED TREKS CAROUSEL
**Trigger**: Shows at bottom if user hasn't scrolled to offerings

#### Design:
- "You might also like" section
- Horizontal scrollable carousel (snap scrolling)
- Shows 4-6 trek cards visible
- Small trek cards: image (200x150), title, difficulty badge, price range
- Click to navigate to another trek details page

---

## API Requirements for Trek Page

### Required Endpoints:
1. **GET** `/trek/{id}` - Trek details
2. **GET** `/offering/trek/{trekId}` - All offerings for this trek
3. **GET** `/offering/{id}` - Individual offering data (for cards)
4. **GET** `/offering-image/trek/{trekId}` - Trek + operator images
5. **GET** `/review/trek/{trekId}` (if exists) - Trek reviews/ratings
6. **GET** `/trek` (with limit=6, order=random/popular) - Related treks

### Data Structure Needed:
```typescript
interface TrekDetailsPageProps {
  trek: {
    id: string
    title: string
    location: string
    description: string
    difficulty: 'easy' | 'moderate' | 'hard' | 'expert'
    duration: string // "6 Days"
    altitude: number // feet
    mainImage: string
    images: string[] // hero carousel
    highlights: string[]
    itinerary: {
      day: number
      title: string
      description: string
      elevation: number
      duration: string
      accommodation: string
      activities: string[]
    }[]
    bestSeasons: string[]
    averageRating: number
    reviewCount: number
    isPopular: boolean
  }
  offerings: {
    id: string
    operatorId: string
    operatorName: string
    operatorLogo: string
    price: number
    maxPrice: number
    rating: number
    nextDeparture: string // ISO date
    groupSizeMin: number
    groupSizeMax: number
    duration: string
    inclusions: string[]
    exclusions: string[]
    images: string[]
  }[]
}
```

---

---

# PAGE 2: OFFERING DETAILS PAGE
**Route**: `/offering/[id]`

## Page Structure Overview

```
├── Hero Section (Hero Image + Operator Card)
│   └── Sticky booking sidebar
├── Quick Info Breadcrumb & Back Button
├── Main Content (2-column layout on desktop)
│   ├── Left Column (65%)
│   │   ├── Offering Overview Card
│   │   ├── Price Breakdown
│   │   ├── Expandable Sections
│   │   │   ├── Itinerary (detailed day-by-day)
│   │   │   ├── Inclusions & Exclusions
│   │   │   ├── Accommodation Details
│   │   │   ├── Group Size & Fitness Level
│   │   │   ├── Cancellation Policy
│   │   │   └── FAQs
│   │   └── Image Gallery (additional operator images)
│   ├── Right Column (35%) - BOOKING SIDEBAR
│   │   ├── Price Card (sticky)
│   │   ├── Date Picker
│   │   ├── Participants Selector
│   │   ├── Booking Summary
│   │   ├── "Book Now" CTA
│   │   └── Quick Info Badges
│   └── Reviews Section (full width)
├── Similar Offerings Carousel
└── Footer
```

---

## Detailed Component Breakdowns

### 1. HERO SECTION
**Height**: 50vh (responsive, min 300px)
**Layout**: Split design

#### Left (60%):
- Primary offering image (operator photo)
- Image gallery carousel (arrows)
- 4-5 images from offering images
- Supports full-screen lightbox on click

#### Right (40%):
- **Operator Info Card** (white, floating, shadow)
  ```
  ┌─────────────────────────┐
  │  [Operator Logo] 60x60  │
  │                         │
  │  Operator Name          │
  │  ⭐ 4.8 (234 reviews)   │
  │                         │
  │  Established: 2015      │
  │  Region: Himalayas      │
  │                         │
  │  [View Operator] btn    │
  └─────────────────────────┘
  ```
- Position: Absolute top-right, with margin (32px)
- Click "View Operator" → navigate to `/operators/[operatorId]`

---

### 2. QUICK INFO BREADCRUMB
```
← Trek Name > This Offering  │  Share ↗  │  Save ❤
```

- Small breadcrumb with back button
- Share button (copy link, social share)
- Save/favorite button with heart icon (toggle state)

---

### 3. OFFERING OVERVIEW CARD
**Type**: White card, detailed header

```
┌──────────────────────────────────────────────────┐
│  Offering Title: "Premium Trek with Base Camp"   │
│  ⭐ 4.8 (234 reviews) | 🏆 Best Value            │
│  📍 Himalayas - Starts from Kathmandu            │
│  ────────────────────────────────────────────── │
│  Duration      Difficulty   Group Size    Level │
│  6 Days    │    Hard    │  6-15 pax   │ Advanced│
│  ────────────────────────────────────────────── │
│  Accommodation: Mountain Hut + Camping          │
│  Stay Type: Mixed Dorm & Private Options        │
│  Year-Round: March - May (Peak Season)          │
└──────────────────────────────────────────────────┘
```

---

### 4. PRICE BREAKDOWN CARD
**Type**: Highlighted info card

```
┌───────────────────────────┐
│ Price per Person:         │
│ ────────────────────────  │
│ Base Price    ₹15,000     │
│ Permits & Tax  ₹1,500     │
│ Insurance       ₹500      │
│ ────────────────────────  │
│ Total         ₹17,000     │
│ (per person for 6 days)   │
│                           │
│ Price valid until: Dec 31 │
└───────────────────────────┘
```

- Card styling: Light green background (#F0FAF5)
- Border-left: 4px solid #2F6F4E
- Use monospace font for numbers (price clarity)

---

### 5. EXPANDABLE SECTIONS (OFFERING-SPECIFIC)

#### A. Itinerary (Detailed)
**More detailed than trek page version**

```
┌────────────────────────────────────────┐
│ Day 1: Kathmandu to Base Camp (2400m)  │
│ ────────────────────────────────────── │
│ Elevation: +1200m | Duration: 8 hrs    │
│ Accommodation: Base Camp Lodge         │
│                                        │
│ Morning:                               │
│  • Breakfast at 7:30 AM                │
│  • Equipment check & briefing          │
│  • Start hiking at 9:00 AM             │
│                                        │
│ Afternoon:                             │
│  • Lunch stop at Rest Point A          │
│  • Resume trekking                     │
│                                        │
│ Evening:                               │
│  • Arrive camp by 5:00 PM              │
│  • Dinner at 7:00 PM                   │
│  • Acclimatization walk (optional)     │
│                                        │
│ Meals: BLD  | Water: Available         │
│ Guides: 2   | Porters: Per group       │
└────────────────────────────────────────┘
```

#### B. Inclusions & Exclusions
**Two-column layout**

Left (Inclusions - green theme):
```
✓ All meals (BLD)
✓ Professional guides
✓ Accommodation
✓ Equipment
✓ Permits
✓ Insurance
```

Right (Exclusions - gray theme):
```
✗ Flights
✗ Personal gear
✗ Tips & gratuity
✗ Additional activities
✗ Alcohol & tobacco
```

#### C. Accommodation Details
```
Night 1-3: Mountain Hut
• Shared rooms (4-6 beds)
• Basic amenities
• Hot water available
• Photo: [Small image]

Night 4-6: Camping
• Shared tents
• Sleeping bag provided
• Camping stove
• Photo: [Small image]
```

#### D. Group Size & Fitness Level
- Group Size: Slider showing 6-15 range
- Fitness Level: Detailed description with checklist
  - Age requirements
  - Physical preparation needed
  - Medical conditions to watch out for
  - Altitude sickness info

#### E. Cancellation Policy
- Structured timeline
- Refund percentages
- Date cutoffs
- Example: "100% refund if cancelled 30 days before"

#### F. FAQs (Offering-Specific)
- Questions like:
  - "What's the best month to do this trek?"
  - "Do I need special equipment?"
  - "What if I have altitude sickness?"
  - "Can I extend the trek?"

---

### 6. IMAGE GALLERY SECTION
**Full-width section below itinerary**

```
Title: "More Photos from This Trek"

Masonry Grid Layout (4 columns on desktop):
[Image 1] [Image 2] [Image 3] [Image 4]
[Image 5] [Image 6] [Image 7]
...
[Load More] button at bottom
```

- Click any image → full-screen lightbox
- Lightbox: Navigate with arrows, close with ESC
- Supports image captions from offering image metadata

---

### 7. RIGHT SIDEBAR - BOOKING WIDGET (STICKY)
**Width**: 35% on desktop, full-width on mobile at bottom
**Position**: Sticky (stays visible while scrolling)

```
┌─────────────────────────────────────┐
│  ₹17,000 per person                 │
│  ⭐ 4.8 (234 reviews)               │
│  ────────────────────────────────── │
│  Select Departure Date               │
│  [Date Picker Calendar]              │
│  Available: Mar 15, 18, 21, 25...    │
│                                      │
│  Number of Participants              │
│  [−] 1 [+]                          │
│  (Total: ₹17,000)                   │
│                                      │
│  ────────────────────────────────── │
│  Total Price: ₹17,000               │
│  Travelers: 1 x ₹17,000             │
│  ────────────────────────────────── │
│                                      │
│  [BOOK NOW] ← Full-width button     │
│  [Save for Later] button (outlined)  │
└─────────────────────────────────────┘

Quick Info Badges (below button):
✓ 48-hour free cancellation
✓ Money-back guarantee
✓ Expert support 24/7
```

#### Book Now Button:
- Size: 56px height, full-width
- Color: Solid green (#2F6F4E)
- Text: "Book Now" or "Reserve Now"
- Hover: Slightly darker green, lift effect
- Click: Opens booking modal/redirects to checkout

#### Responsive Behavior (Mobile):
- Fixed at bottom of viewport
- Half-screen height initially
- Slides up when clicked
- Dismissible with back/close button

---

### 8. REVIEWS SECTION
**Full-width, below main content**

```
─────────────────────────────────────
Traveller Reviews (h2)
⭐ 4.8 out of 5 (234 reviews)
[Filter: All] [5 Stars] [4+ Stars] [Recent]
─────────────────────────────────────

[Review Card 1]
[Review Card 2]
[Review Card 3]
...
[Load More Reviews] button

[Write a Review] CTA (if user logged in and booked)
```

#### Review Card:
```
┌──────────────────────────────────────┐
│ [User Avatar] John Doe               │
│ ⭐⭐⭐⭐⭐ 5 stars                    │
│ "Best trek experience ever!"          │
│ January 15, 2026                      │
│                                       │
│ Pros:                                 │
│ ✓ Amazing views                       │
│ ✓ Great guides                        │
│ ✓ Good food                           │
│                                       │
│ "The trek was incredible. The guides  │
│  were knowledgeable and friendly...."  │
│                                       │
│ [Helpful] [Share]                     │
│                                       │
│ Operator Response (if available):     │
│ "Thank you for choosing us! We'd..."  │
│ - Operator Name, Feb 1, 2026          │
└──────────────────────────────────────┘
```

---

### 9. SIMILAR OFFERINGS CAROUSEL
**At bottom, before footer**

```
Other treks by this operator:
[Offering Card 1] [Offering Card 2] [Offering Card 3]
← scroll carousel →
```

- Same card style as trek page offerings
- Smaller size (200px width)
- Shows 3-4 offerings visible
- Click to navigate to another offering

---

## API Requirements for Offering Page

### Required Endpoints:
1. **GET** `/offering/{id}` - Offering details (core data)
2. **GET** `/offering-date/offering/{offeringId}` - Available departure dates
3. **GET** `/offering-image/{id}` OR `/offering-image/offering/{offeringId}` - Offering images
4. **GET** `/operator/{operatorId}` - Operator details (for card)
5. **GET** `/review/offering/{offeringId}` (if exists) - Reviews for this offering
6. **GET** `/offering/operator/{operatorId}` - Similar offerings by operator
7. **POST** `/booking` - Create booking (when user clicks "Book Now")

### Data Structure Needed:
```typescript
interface OfferingDetailsPageProps {
  offering: {
    id: string
    operatorId: string
    operatorName: string
    operatorLogo: string
    operatorRating: number
    operatorReviewCount: number
    trekId: string
    trekTitle: string
    trekDifficulty: string
    title: string
    description: string
    pricePerPerson: number
    maxPrice?: number
    duration: string
    itinerary: {
      day: number
      title: string
      description: string
      activities: string[]
      elevation: number
      accommodation: string
      meals: string[] // ['B', 'L', 'D']
      duration: string
    }[]
    inclusions: string[]
    exclusions: string[]
    accommodationType: string
    stayType: string // 'Hut', 'Camping', 'Mix'
    groupSizeMin: number
    groupSizeMax: number
    fitnessLevel: string
    cancellationPolicy: string
    images: string[]
    averageRating: number
    reviewCount: number
  }
  availableDates: {
    id: string
    departureDate: string // ISO date
    availableSlots: number
    spotsRemaining: number
  }[]
  reviews: {
    id: string
    userName: string
    userAvatar?: string
    rating: number
    title: string
    comment: string
    createdAt: string
    operatorResponse?: string
    operatorResponseDate?: string
  }[]
}
```

---

---

# ADDITIONAL API REQUIREMENTS

## New Endpoints Needed (Currently Missing)

### 1. Trek Reviews Endpoint
**Current**: Reviews are fetched by offering, not by trek
**Needed**: 
```
GET /review/trek/{trekId}
- Returns: Average rating + review count for trek
- Used for: Trek page rating display
```

### 2. Offering Reviews Endpoint (Potentially Missing)
**If not available via** `/review/offering/{offeringId}`
```
GET /review/offering/{offeringId}
- Returns: Offering-specific reviews (not just trek reviews)
- Needed for: Offering page review section
```

### 3. Operator Detail Endpoint (Already Have)
**GET** `/operator/{id}` ✅ Available
- Used for: Operator card on offering page

### 4. Similar/Related Offerings Endpoint
**Optional but recommended**:
```
GET /offering/related/{offeringId}
- Query params: ?limit=6
- Returns: Offerings from same operator or similar trek
- Fallback: Use existing `/offering/operator/{operatorId}`
```

### 5. Image Handling Enhancement
**Current**: Likely need to combine:
- `/offering-image/trek/{trekId}` - Gets all images for trek
- `/offering-image/offering/{offeringId}` - Gets offering-specific images (if exists)

**Check**: Can we filter by offering? If not, need:
```
GET /offering-image/offering/{offeringId}
- Returns: Images uploaded specifically for this offering
```

---

## Summary of All API Calls Needed

### Trek Details Page:
```
1. GET /trek/{id}
2. GET /offering/trek/{trekId}
3. GET /offering-image/trek/{trekId}
4. GET /review/trek/{trekId} [NEW if not available]
5. GET /trek?limit=6&order=popular [for related treks]
6. GET /operator/{operatorId} [for offering operator cards - batch call]
```

### Offering Details Page:
```
1. GET /offering/{id}
2. GET /offering-date/offering/{offeringId}
3. GET /offering-image/offering/{offeringId} [or filter from trek images]
4. GET /operator/{operatorId}
5. GET /review/offering/{offeringId} [NEW if not available]
6. GET /offering/operator/{operatorId}?limit=6 [for similar offerings]
```

---

# DESIGN SYSTEM & STYLING CONSTANTS

## Color Palette
```typescript
const colors = {
  primary: '#2F6F4E',        // Forest green (actions, accents)
  secondary: '#FFC107',       // Gold (ratings, badges)
  danger: '#DC2626',          // Red (warnings, cancellations)
  success: '#10B981',         // Green (confirmations)
  
  text: {
    primary: '#1C1E1A',       // Dark gray (headings, main text)
    secondary: '#6B7280',     // Medium gray (labels)
    muted: '#9CA3AF',         // Light gray (hints)
  },
  
  bg: {
    default: '#FFFFFF',       // White (cards)
    subtle: '#F3F4F2',        // Very light gray (backgrounds)
    muted: '#F9FAFB',         // Light gray (hover states)
  },
  
  border: '#E5E7EB',          // Light border color
}
```

## Typography
```typescript
const typography = {
  h1: { size: '56px', weight: 700, lineHeight: 1.2 },    // Hero titles
  h2: { size: '40px', weight: 700, lineHeight: 1.2 },    // Section titles
  h3: { size: '28px', weight: 600, lineHeight: 1.3 },    // Card titles
  h4: { size: '20px', weight: 600, lineHeight: 1.4 },    // Subsection titles
  body: { size: '16px', weight: 400, lineHeight: 1.6 },  // Main text
  small: { size: '14px', weight: 400, lineHeight: 1.5 }, // Labels
  tiny: { size: '12px', weight: 500, lineHeight: 1.4 },  // Badges
}
```

## Spacing Scale
```typescript
const spacing = {
  xs: '4px',
  sm: '8px',
  md: '16px',
  lg: '24px',
  xl: '32px',
  xxl: '48px',
  xxxl: '64px',
}
```

## Border Radius
```typescript
const borderRadius = {
  sm: '4px',
  md: '8px',
  lg: '12px',
  xl: '16px',
  full: '999px',
}
```

## Shadows
```typescript
const shadows = {
  sm: '0 1px 2px rgba(0, 0, 0, 0.05)',
  md: '0 2px 8px rgba(0, 0, 0, 0.08)',
  lg: '0 4px 12px rgba(0, 0, 0, 0.1)',
  xl: '0 8px 24px rgba(0, 0, 0, 0.12)',
}
```

## Animation Timings
```typescript
const animations = {
  fast: '0.2s ease-out',
  normal: '0.3s ease-out',
  slow: '0.5s ease-out',
  verySlow: '0.8s ease-out',
}
```

---

# RESPONSIVE BREAKPOINTS

```typescript
const breakpoints = {
  mobile: '< 768px',       // Single column, full-width
  tablet: '768px - 1024px', // 2-3 columns, adjusted spacing
  desktop: '1024px - 1440px', // Full design, sticky sidebars
  wide: '> 1440px',        // Max-width container (1440px), centered
}

// Layout changes:
// Mobile: Hero 100vh, single column content, bottom sticky CTA
// Tablet: Hero 60vh, 1.5 column layout
// Desktop: Hero 50vh, 2-column (65/35 split), sticky sidebar
// Wide: Same, but centered with max-width
```

---

# INTERACTION PATTERNS

## Hover Effects
- **Cards**: Subtle lift (y: -4px) + shadow increase
- **Buttons**: Color darken + slight scale (1.02)
- **Links**: Color change + underline
- **Expandable**: Background color change to #F9FAFB

## Loading States
- Skeleton loaders for images and content cards
- Pulse animation for skeleton screens
- Text: Gray placeholder "Loading..."

## Success/Error States
- **Success**: Green checkmark, toast notification (top-right)
- **Error**: Red alert box, error icon, retry button
- **Validation**: Red border on input, error message below

## Mobile-Specific
- Tab navigation at bottom (simplified)
- Drawers/sheets instead of dropdowns
- Touch-friendly sizing (min 48px tap targets)
- No hover effects, use active states instead

---

# PERFORMANCE OPTIMIZATION

## Image Optimization
- Use Next.js `Image` component with `fill` layout
- Responsive sizes for different breakpoints
- Quality: 85 for gallery, 90 for cards
- Format: WebP with fallback
- Lazy loading: Observer-based

## Code Splitting
- Offer details modal: Dynamic import
- Review comments: Virtual scroll for large lists
- Lightbox gallery: Lazy load library

## Data Fetching
- Parallel API calls where possible
- Cache trek/offering data for 1 hour (stale-while-revalidate)
- Prefetch related offerings/treks on hover
- Infinite scroll for reviews (load next 10 on scroll)

---

# ACCESSIBILITY CHECKLIST

- [ ] Semantic HTML (h1, h2, button, etc.)
- [ ] ARIA labels for icons and images
- [ ] Keyboard navigation (Tab, Enter, ESC)
- [ ] Color contrast ≥ 4.5:1 for text
- [ ] Focus indicators on interactive elements
- [ ] Alt text for all images
- [ ] Form labels associated with inputs
- [ ] Skip links for main navigation
- [ ] Proper heading hierarchy
- [ ] Error messages linked to form fields

---

# MIGRATION PLAN FROM CURRENT TO NEW DESIGN

1. **Phase 1**: Create new component structure (2-3 days)
   - TrekDetailsPageRedesigned.tsx
   - OfferingDetailsPageRedesigned.tsx
   - Shared components (Hero, Accordion, etc.)

2. **Phase 2**: Implement Trek Details page (3-4 days)
   - Hero section
   - Expandable sections
   - Offerings grid
   - Styling & animations

3. **Phase 3**: Implement Offering Details page (3-4 days)
   - Hero with operator card
   - Sidebar booking widget
   - Detailed itinerary
   - Reviews section

4. **Phase 4**: Polish & optimization (1-2 days)
   - Mobile responsiveness
   - Animation timing
   - Performance optimization
   - Accessibility audit

5. **Phase 5**: Testing & deployment (1 day)
   - E2E testing
   - Cross-browser testing
   - Deployment & monitoring

---

# CONCLUSION

This design represents a significant upgrade from the current expandable card system to a professional, modern marketplace-style experience. The two-page structure provides:

✅ **Better Information Hierarchy**: Trek overview → Offering comparison → Booking details
✅ **Higher Conversion**: Clear CTAs and simplified booking flow
✅ **Premium Feel**: Modern design with smooth animations
✅ **Mobile-First**: Works flawlessly on all devices
✅ **Accessibility**: WCAG compliant, keyboard navigable
✅ **Scalability**: Component-based, reusable across the app

This follows the design patterns used by Booking.com, Airbnb, and other leading travel/outdoor platforms.

