# Mobile-First Quick Reference

**For developers building new features on GoHigh**

---

## TL;DR

**Always design mobile-first.** Add larger screen styles with `sm:`, `md:`, `lg:` breakpoints.

---

## 1-Minute Setup

```tailwind
/* Mobile (375px) - No breakpoint needed */
.component {
  padding: 1rem;           /* py-4 */
  font-size: 0.875rem;     /* text-sm */
  display: flex;           /* flex */
  flex-direction: column;   /* flex-col */
}

/* Tablet (640px) - sm: breakpoint */
.component {
  @apply sm:padding-6;         /* py-6 on tablet */
  @apply sm:text-base;         /* text-base on tablet */
  @apply sm:flex-row;          /* flex-row on tablet */
}

/* Desktop (1024px+) - md/lg: breakpoints */
.component {
  @apply md:py-8 lg:py-12;     /* py-8 on desktop */
  @apply md:text-lg;           /* text-lg on desktop */
}
```

---

## Key Responsive Classes

### Text Sizing
```tailwind
text-sm           /* Mobile: 14px */
sm:text-base      /* Tablet: 16px */
md:text-lg        /* Desktop: 18px */
```

### Padding/Margins
```tailwind
py-4              /* Mobile: 16px vertical */
sm:py-6           /* Tablet: 24px */
md:py-8 lg:py-12  /* Desktop: 32px or 48px */
```

### Grid Layouts
```tailwind
grid-cols-1       /* Mobile: 1 column */
sm:grid-cols-2    /* Tablet: 2 columns */
lg:grid-cols-3    /* Desktop: 3 columns */
gap-4 sm:gap-6    /* Tighter on mobile, looser on desktop */
```

### Visibility
```tailwind
hidden sm:block   /* Hidden on mobile, show on tablet+ */
sm:hidden         /* Show on mobile, hide on tablet+ */
```

### Images & Heights
```tailwind
h-40 sm:h-64      /* Mobile: 160px, Desktop: 256px */
```

---

## Mobile-First Pattern

```
START with mobile styles (no breakpoint)
    ↓
ADD tablet styles (sm:)
    ↓
ADD desktop styles (md: lg:)
```

### Example: Trek Card

```tsx
<div className="bg-white rounded-lg sm:rounded-2xl p-4 sm:p-6">
  {/* Mobile: rounded-lg, p-4 */}
  {/* Tablet+: rounded-2xl, p-6 */}
  
  <img className="h-40 sm:h-64" />
  {/* Mobile: 160px, Tablet+: 256px */}
  
  <h3 className="text-base sm:text-xl">
    {/* Mobile: small text, Tablet+: larger */}
  </h3>
  
  <p className="hidden sm:block text-sm">
    {/* Hidden on mobile, shown on tablet+ */}
  </p>
  
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
    {/* Mobile: 1 col, tight gap */}
    {/* Tablet+: 2 cols, loose gap */}
  </div>
</div>
```

---

## Tailwind Breakpoints (GoHigh)

```
Default:  Mobile (< 640px)
sm:       Small   (≥ 640px)   /* iPad Portrait */
md:       Medium  (≥ 1024px)  /* iPad Landscape */
lg:       Large   (≥ 1280px)  /* Desktop */
```

---

## Mobile-First Checklist

- [x] Design for 375px first
- [x] Hide non-critical content on mobile (`hidden sm:block`)
- [x] Reduce padding/margins on mobile
- [x] Use compact text sizes
- [x] Single-column layouts
- [x] Large touch targets (40px+)
- [x] Add tablet styles (sm:)
- [x] Add desktop styles (md:/lg:)
- [x] Test at all breakpoints

---

## Common Patterns

### Responsive Header
```tsx
<h1 className="text-3xl sm:text-4xl md:text-5xl font-bold">
  Title
</h1>
```

### Responsive Grid
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
  {items.map(item => <Card key={item.id} {...item} />)}
</div>
```

### Responsive Flex
```tsx
<div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
  <Sidebar />
  <Content />
</div>
```

### Responsive Spacing
```tsx
<section className="py-8 sm:py-12 md:py-16 px-4 sm:px-6 lg:px-8">
  Content
</section>
```

### Responsive Buttons
```tsx
<button className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base">
  Click me
</button>
```

### Hide on Mobile, Show on Desktop
```tsx
<nav className="hidden sm:block">
  Desktop navigation
</nav>
```

### Show on Mobile, Hide on Desktop
```tsx
<button className="sm:hidden">
  Mobile menu toggle
</button>
```

---

## Do's & Don'ts

### ✅ DO
- Start with mobile styles (no breakpoint)
- Use `hidden sm:block` for desktop-only content
- Use `sm:hidden` for mobile-only content
- Test at 375px, 640px, 1024px+
- Keep touch targets 40px+ minimum
- Reduce vertical scrolling

### ❌ DON'T
- Start with desktop styles and add `mobile:` variants (doesn't exist)
- Use `max-width` constraints without breakpoints
- Make text too small on mobile
- Use multi-column layouts on mobile
- Forget to test at actual breakpoints
- Add unnecessary animations on mobile

---

## Real Examples from GoHigh

### Hero Section (HeroSection.tsx)
```tsx
/* Mobile-first */
<h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold">
  Discover Your Next Adventure
</h1>

<div className="grid grid-cols-1 sm:grid-cols-5 gap-2 sm:gap-3">
  {/* Mobile: 1 col, Tablet+: 5 col */}
</div>
```

### Trek Card (TrekCard.tsx)
```tsx
<div className="h-40 sm:h-64">
  {/* Mobile: 160px, Desktop: 256px */}
</div>

<h3 className="text-base sm:text-xl line-clamp-2">
  {/* Mobile: smaller, Desktop: larger */}
</h3>

<p className="hidden sm:block text-sm">
  {/* Hidden on mobile, shown on desktop */}
</p>
```

### Grid Layout (FeaturedTreks.tsx)
```tsx
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
  {treks.map(trek => <TrekCard key={trek.id} trek={trek} />)}
</div>
```

---

## Performance Tips

1. **Hide vs Display**: Use `hidden sm:block` instead of conditional rendering
2. **Image Sizing**: Use `h-40 sm:h-64` instead of loading different images
3. **CSS Classes**: Tailwind optimizes all used classes, no runtime penalty
4. **Breakpoints**: Only use what you need (sm: and md: cover 90% of cases)

---

## Resources

- [Tailwind Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [GoHigh Mobile Design Guide](./MOBILE_DESIGN_GUIDE.md)
- [Mobile Redesign Summary](./MOBILE_REDESIGN_SUMMARY.md)

---

## Questions?

Refer to the full [MOBILE_DESIGN_GUIDE.md](./MOBILE_DESIGN_GUIDE.md) for detailed explanations and examples.

Remember: **Mobile-first = simpler, faster, better UX** 📱
