# Offering Images Integration Plan

## Overview
Integration of new offering-image APIs to allow operators to upload trek images tied to their offerings, and enable travellers/users to view these images when browsing treks.

---

## API Endpoints Analysis

### Operator Endpoints
1. **POST /offering-image** - Upload image for offering
2. **GET /offering-image/my-images** - Get operator's uploaded images (with filters)
3. **DELETE /offering-image/{id}** - Delete own image

### Admin Endpoints
4. **POST /offering-image/admin** - Admin upload image
5. **GET /offering-image/admin/all** - Admin view all images
6. **DELETE /offering-image/admin/{id}** - Admin delete any image

### Public/View Endpoints
7. **GET /offering-image/trek/{trekId}** - Get all images for a trek
8. **GET /offering-image/offering/{offeringId}** - Get images for specific offering

---

## Integration Points & UI Design

### 1. **Operator Dashboard - Image Management**

#### Location: `/app/operator/offerings/[offeringId]/page.tsx`
**Purpose**: Allow operators to manage images for their specific offering

**UI Changes:**
- Add new collapsible section: **"Offering Images"** (similar to existing sections)
- Display grid/carousel of uploaded images
- Upload button with drag-and-drop support
- Each image shows:
  - Thumbnail preview
  - Month tag (visual badge: "March", "April", etc.)
  - Caption (truncated with tooltip)
  - Delete button
  - Edit caption button

**Features:**
- Multi-image upload with preview
- Month selector (dropdown: Jan-Dec)
- Caption input (optional, max 200 chars)
- Filter uploaded images by month
- Sort by upload date or month
- Delete confirmation modal
- Success/error toasts

**Component Structure:**
```tsx
<OfferingImagesSection>
  <ImageUploadZone />
  <ImageFilters month={selectedMonth} />
  <ImageGrid>
    <ImageCard
      image={image}
      onDelete={handleDelete}
      onEditCaption={handleEditCaption}
    />
  </ImageGrid>
</OfferingImagesSection>
```

---

#### Location: `/app/operator/treks/page.tsx`
**Purpose**: Quick access to image management from offerings list

**UI Changes:**
- Add "Manage Images" button next to "Manage Dates"
- Opens modal or navigates to offering detail page with images section expanded
- Show image count badge on each offering row (e.g., "5 images")

---

### 2. **Traveller - Trek Detail Page**

#### Location: `/app/treks/[id]/page.tsx`
**Purpose**: Display offering images grouped by operator

**Current State:**
- Uses `TrekImageGallery` component for main trek images
- Shows `OperatorOfferingCard` components for each operator

**UI Enhancements:**

**A. Enhanced Image Gallery:**
- Replace static trek images with dynamic offering images
- Fetch images using `GET /offering-image/trek/{trekId}`
- Group images by:
  - Operator (show operator logo/name badge)
  - Month (seasonal tabs/filters)
- Caption overlay on hover
- Operator attribution ("Photo by [Operator Name]")

**B. Operator Offering Cards:**
- Add "View Photos" button/link
- Show image count: "See 12 photos"
- Click opens lightbox/modal with operator's offering images
- Filter by month in the modal

**Component Structure:**
```tsx
<TrekDetailPage>
  <EnhancedImageGallery 
    trekId={trekId}
    images={offeringImages} 
    groupBy="operator" // or "month"
  />
  
  <OperatorOfferingsList>
    <OperatorOfferingCard
      offering={offering}
      imageCount={imageCount}
      onViewPhotos={openImageModal}
    />
  </OperatorOfferingsList>
  
  <OfferingImagesModal
    offeringId={selectedOffering}
    isOpen={modalOpen}
    onClose={closeModal}
  />
</TrekDetailPage>
```

**Visual Design:**
- Month filter tabs (Mar, Apr, May, Jun...) with image counts
- Grid layout: 3 columns on desktop, 2 on tablet, 1 on mobile
- Lazy loading for performance
- Lightbox for full-size viewing
- Swipe gestures on mobile

---

### 3. **Admin Dashboard - Image Moderation**

#### Location: `/app/admin/offerings/page.tsx` (new) or `/app/admin/treks/[id]/page.tsx`
**Purpose**: Admin oversight of all offering images

**UI Components:**

**A. Admin Images Overview Page**
- DataTable with columns:
  - Thumbnail
  - Trek Name
  - Operator Name
  - Offering ID
  - Month
  - Caption
  - Upload Date
  - Actions (View, Delete)
- Filters:
  - Trek (dropdown/search)
  - Operator (dropdown/search)
  - Month (multi-select)
  - Date range
- Bulk actions: Delete selected

**B. Trek Detail Page Enhancement**
- Add "Images" tab
- Show all offering images for this trek
- Filter by operator
- Quick delete action

**Component Structure:**
```tsx
<AdminImagesPage>
  <AdminHeader title="Offering Images" />
  <ImageFilters
    treks={treks}
    operators={operators}
    months={months}
    onFilterChange={handleFilter}
  />
  <DataTable
    columns={imageColumns}
    data={images}
    actions={['view', 'delete']}
  />
</AdminImagesPage>
```

---

## New Components to Create

### 1. **OfferingImageUpload** (`/app/components/operator/OfferingImageUpload.tsx`)
- Drag-and-drop zone
- Multiple file selection
- Image preview before upload
- Month selector
- Caption input
- Progress indicator
- Validation (file type, size)

### 2. **OfferingImageGrid** (`/app/components/operator/OfferingImageGrid.tsx`)
- Responsive grid layout
- Image card with actions
- Month badge
- Caption tooltip
- Delete confirmation

### 3. **TrekImageGalleryEnhanced** (`/app/components/treks/TrekImageGalleryEnhanced.tsx`)
- Extends existing TrekImageGallery
- Operator attribution
- Month filtering
- Caption overlay
- Source from offering-image API

### 4. **OfferingImagesModal** (`/app/components/treks/OfferingImagesModal.tsx`)
- Lightbox-style modal
- Image carousel
- Month filter tabs
- Caption display
- Share functionality

### 5. **MonthSelector** (`/app/components/ui/MonthSelector.tsx`)
- Reusable month picker
- Visual calendar-style selector
- Used in upload and filter contexts

### 6. **ImageCard** (`/app/components/ui/ImageCard.tsx`)
- Reusable image display card
- Hover actions
- Badge overlays
- Responsive sizing

---

## API Integration Layer

### New Service: `/app/lib/api/services/offering-image.service.ts`

```typescript
import { apiClient } from "../client";
import type { 
  OfferingImageResponseDto, 
  CreateOfferingImageDto,
  PaginatedResponse 
} from "@/app/lib/api/types";

export const offeringImageService = {
  // Operator endpoints
  uploadImage: async (data: CreateOfferingImageDto): Promise<OfferingImageResponseDto> => {
    const response = await apiClient.post<OfferingImageResponseDto>(
      "/offering-image",
      data
    );
    return response.data;
  },

  getMyImages: async (params?: {
    page?: number;
    limit?: number;
    trekId?: string;
    offeringId?: string;
    operatorId?: string;
    month?: number;
    sortBy?: 'createdAt' | 'month';
    order?: 'asc' | 'desc';
  }): Promise<PaginatedResponse<OfferingImageResponseDto>> => {
    const response = await apiClient.get<PaginatedResponse<OfferingImageResponseDto>>(
      "/offering-image/my-images",
      { params }
    );
    return response.data;
  },

  deleteImage: async (id: string): Promise<void> => {
    await apiClient.delete(`/offering-image/${id}`);
  },

  // Public endpoints
  getImagesByTrek: async (
    trekId: string,
    params?: {
      page?: number;
      limit?: number;
      offeringId?: string;
      operatorId?: string;
      month?: number;
      sortBy?: 'createdAt' | 'month';
      order?: 'asc' | 'desc';
    }
  ): Promise<PaginatedResponse<OfferingImageResponseDto>> => {
    const response = await apiClient.get<PaginatedResponse<OfferingImageResponseDto>>(
      `/offering-image/trek/${trekId}`,
      { params }
    );
    return response.data;
  },

  getImagesByOffering: async (
    offeringId: string,
    params?: {
      page?: number;
      limit?: number;
      month?: number;
      sortBy?: 'createdAt' | 'month';
      order?: 'asc' | 'desc';
    }
  ): Promise<PaginatedResponse<OfferingImageResponseDto>> => {
    const response = await apiClient.get<PaginatedResponse<OfferingImageResponseDto>>(
      `/offering-image/offering/${offeringId}`,
      { params }
    );
    return response.data;
  },

  // Admin endpoints
  adminUploadImage: async (data: CreateOfferingImageDto): Promise<OfferingImageResponseDto> => {
    const response = await apiClient.post<OfferingImageResponseDto>(
      "/offering-image/admin",
      data
    );
    return response.data;
  },

  adminGetAllImages: async (params?: {
    page?: number;
    limit?: number;
    trekId?: string;
    offeringId?: string;
    operatorId?: string;
    month?: number;
    sortBy?: 'createdAt' | 'month';
    order?: 'asc' | 'desc';
  }): Promise<PaginatedResponse<OfferingImageResponseDto>> => {
    const response = await apiClient.get<PaginatedResponse<OfferingImageResponseDto>>(
      "/offering-image/admin/all",
      { params }
    );
    return response.data;
  },

  adminDeleteImage: async (id: string): Promise<void> => {
    await apiClient.delete(`/offering-image/admin/${id}`);
  },
};
```

---

### New Types: `/app/lib/api/types/offering-image.ts`

```typescript
export interface OfferingImageResponseDto {
  id: string;
  imageUrl: string;
  month?: number; // 1-12
  caption?: string;
  createdAt: string;
  trek?: {
    id: string;
    title: string;
    location: string;
  };
  offering?: {
    id: string;
    price: number;
  };
  uploadedBy?: {
    id: string;
    name: string;
    profileImage?: string;
  };
}

export interface CreateOfferingImageDto {
  trekId: string;
  offeringId: string;
  imageUrl: string;
  month?: number; // 1-12
  caption?: string;
}

export interface PaginatedResponse<T> {
  images: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
```

---

### New Hooks: `/app/lib/hooks/offering-images/useOfferingImages.ts`

```typescript
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { offeringImageService } from '@/app/lib/api/services/offering-image.service';
import type { CreateOfferingImageDto } from '@/app/lib/api/types';

// Operator hooks
export const useUploadOfferingImage = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: offeringImageService.uploadImage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['offeringImages'] });
    },
  });
};

export const useMyOfferingImages = (params?: {
  page?: number;
  limit?: number;
  trekId?: string;
  offeringId?: string;
  month?: number;
  sortBy?: 'createdAt' | 'month';
  order?: 'asc' | 'desc';
}) => {
  return useQuery({
    queryKey: ['offeringImages', 'my', params],
    queryFn: () => offeringImageService.getMyImages(params),
  });
};

export const useDeleteOfferingImage = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: offeringImageService.deleteImage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['offeringImages'] });
    },
  });
};

// Public hooks
export const useTrekImages = (trekId: string, params?: {
  page?: number;
  limit?: number;
  offeringId?: string;
  operatorId?: string;
  month?: number;
}) => {
  return useQuery({
    queryKey: ['offeringImages', 'trek', trekId, params],
    queryFn: () => offeringImageService.getImagesByTrek(trekId, params),
    enabled: !!trekId,
  });
};

export const useOfferingImages = (offeringId: string, params?: {
  page?: number;
  limit?: number;
  month?: number;
}) => {
  return useQuery({
    queryKey: ['offeringImages', 'offering', offeringId, params],
    queryFn: () => offeringImageService.getImagesByOffering(offeringId, params),
    enabled: !!offeringId,
  });
};

// Admin hooks
export const useAdminAllOfferingImages = (params?: {
  page?: number;
  limit?: number;
  trekId?: string;
  offeringId?: string;
  operatorId?: string;
  month?: number;
}) => {
  return useQuery({
    queryKey: ['offeringImages', 'admin', 'all', params],
    queryFn: () => offeringImageService.adminGetAllImages(params),
  });
};

export const useAdminDeleteOfferingImage = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: offeringImageService.adminDeleteImage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['offeringImages'] });
    },
  });
};
```

---

## Implementation Phases

### Phase 1: Foundation (Day 1)
- [ ] Create types in `/app/lib/api/types/offering-image.ts`
- [ ] Create service in `/app/lib/api/services/offering-image.service.ts`
- [ ] Create hooks in `/app/lib/hooks/offering-images/useOfferingImages.ts`
- [ ] Export from index files

### Phase 2: Reusable Components (Day 2)
- [ ] `MonthSelector` - Month picker UI
- [ ] `ImageCard` - Image display card with actions
- [ ] `OfferingImageUpload` - Upload zone component
- [ ] `OfferingImageGrid` - Image grid layout

### Phase 3: Operator Features (Day 3-4)
- [ ] Update `/app/operator/offerings/[offeringId]/page.tsx`
  - Add "Offering Images" collapsible section
  - Integrate upload functionality
  - Integrate image grid with delete
- [ ] Update `/app/operator/treks/page.tsx`
  - Add image count badge
  - Add "Manage Images" button

### Phase 4: Traveller Features (Day 5-6)
- [ ] Create `TrekImageGalleryEnhanced` component
- [ ] Create `OfferingImagesModal` component
- [ ] Update `/app/treks/[id]/page.tsx`
  - Replace static gallery with dynamic
  - Add month filtering
  - Add operator attribution
  - Integrate offering images modal in operator cards

### Phase 5: Admin Features (Day 7)
- [ ] Create `/app/admin/offerings/images/page.tsx` (new admin page)
- [ ] Add admin image management components
- [ ] Add DataTable for image overview
- [ ] Implement bulk actions

### Phase 6: Polish & Testing (Day 8)
- [ ] Error handling and loading states
- [ ] Responsive design testing
- [ ] Image optimization and lazy loading
- [ ] Accessibility improvements (alt text, keyboard nav)
- [ ] Toast notifications for all actions
- [ ] Documentation updates

---

## UI/UX Patterns

### Month Display
- Use abbreviated month names: "Jan", "Feb", "Mar", etc.
- Color-coded badges by season:
  - Winter (Dec-Feb): Blue gradient
  - Spring (Mar-May): Green gradient
  - Summer (Jun-Aug): Orange gradient
  - Fall (Sep-Nov): Brown gradient

### Image Upload
- Max file size: 5MB per image
- Accepted formats: JPG, PNG, WebP
- Drag-and-drop with click fallback
- Multiple file selection
- Preview before upload with edit option
- Progress bar during upload

### Image Display
- Aspect ratio: 16:9 for consistency
- Lazy loading for performance
- Skeleton loaders during fetch
- Hover effects: Zoom + overlay with actions
- Caption: Max 200 chars, truncated at 80 with "..." and tooltip

### Filters
- Month: Multi-select chips
- Operator: Dropdown with search (for admins/trek detail)
- Sort: Dropdown (Recent first, Month, Oldest first)

### Responsive Breakpoints
- Mobile (<640px): 1 column
- Tablet (640-1024px): 2 columns
- Desktop (>1024px): 3 columns

---

## Performance Considerations

1. **Pagination**: Load 12 images per page by default
2. **Lazy Loading**: Use `IntersectionObserver` for image loading
3. **Image Optimization**: Use Next.js Image component with proper sizing
4. **Caching**: React Query with 5-minute stale time
5. **Debouncing**: 500ms debounce on search/filter inputs
6. **Prefetching**: Prefetch next page on scroll

---

## Accessibility

1. **Alt Text**: Use caption or auto-generate from trek name + month
2. **Keyboard Navigation**: Tab through images, Enter to view full size
3. **Screen Readers**: Proper ARIA labels on all interactive elements
4. **Focus Management**: Trap focus in modals
5. **Color Contrast**: Ensure text on image overlays meets WCAG AA

---

## Error Handling

1. **Upload Failures**: Retry mechanism + clear error message
2. **Network Errors**: Offline indicator + retry button
3. **Permission Errors**: Redirect to auth or show permission message
4. **404s**: Fallback to placeholder image or empty state
5. **Validation Errors**: Inline validation with helpful messages

---

## Security Considerations

1. **Image URLs**: Validate URLs before upload
2. **File Types**: Server-side validation in addition to client-side
3. **Authorization**: Ensure operators can only manage their own images
4. **CSRF Protection**: Already handled by apiClient
5. **Rate Limiting**: Respect API rate limits with exponential backoff

---

## Testing Checklist

- [ ] Operator can upload images successfully
- [ ] Month selector works correctly (1-12)
- [ ] Caption input respects character limit
- [ ] Delete confirmation prevents accidental deletion
- [ ] Images display correctly on trek detail page
- [ ] Filtering by month works
- [ ] Operator attribution is visible
- [ ] Admin can view and delete any image
- [ ] Pagination works correctly
- [ ] Mobile responsive design
- [ ] Accessibility features work
- [ ] Error states display appropriately
- [ ] Loading states provide feedback

---

## Future Enhancements

1. **Image Editing**: Crop, rotate, filters before upload
2. **Bulk Upload**: Upload multiple images at once
3. **Image Sets**: Group images into galleries/albums
4. **User-Generated Content**: Allow travellers to upload trek photos
5. **Image Reviews**: Admin approval workflow before images go live
6. **Social Sharing**: Share individual images to social media
7. **Image Analytics**: Track which images get the most views
8. **AI Tagging**: Auto-tag images with landmarks, weather, etc.

---

## Summary

This integration plan provides a comprehensive approach to implementing offering images across the platform:

1. **Operators** get an intuitive interface to showcase their treks through month-specific images
2. **Travellers** get a rich, visual experience when browsing treks with real photos from actual operators
3. **Admins** get oversight tools to moderate and manage all images in the system

The phased approach ensures steady progress with each phase building on the previous, allowing for testing and iteration at each stage.
