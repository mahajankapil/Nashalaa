# Nashala Couture - Complete App Documentation

## 📱 App Overview

Nashala Couture is a modern React-based mobile-first web application for a tailoring and custom dress design service. The app allows users to browse services, book appointments with tailors, view design galleries, and manage their profiles.

**Key Features:**
- Service catalog with tailoring and custom design options
- Appointment booking system with date/time selection
- Design gallery showcasing bridal and traditional wear
- User profile management with loyalty coins system
- Real-time chat for customer support
- Responsive design optimized for mobile and desktop

---

## 🛠️ Technical Stack

### Frontend Framework
- **React 19**: Modern React with concurrent features and improved performance
- **TypeScript**: Type-safe JavaScript for better development experience
- **Vite**: Fast build tool and development server

### Styling & UI
- **Tailwind CSS**: Utility-first CSS framework loaded via CDN
- **Custom Color Palette**:
  - Primary: Maroon (#800000)
  - Secondary: Gold (#D4AF37)
  - Background: Cream (#FFF8F0)
  - Surface: White (#FFFFFF)
- **Material Symbols**: Google's icon font for consistent iconography

### Routing & State
- **React Router DOM v7**: Client-side routing with HashRouter
- **React Hooks**: useState, useNavigate for component state and navigation

### Fonts
- **Manrope**: Sans-serif font for body text
- **Playfair Display**: Serif font for headings
- **Plus Jakarta Sans**: Display font for branding

### Build & Development
- **Vite**: Fast HMR (Hot Module Replacement) during development
- **ES Modules**: Modern JavaScript module system
- **Import Maps**: For dependency management in production

---

## 🎨 Design System & UI Principles

### Design Principles
- **Mobile-First**: Optimized for touch interactions
- **Thumb-Friendly**: Large touch targets (44px minimum)
- **Vertical Scrolling**: Primary navigation pattern
- **Horizontal Carousels**: For content discovery (hero, categories, products)

### Navigation
- **Bottom Navigation Bar (Mobile)**: Fixed at screen bottom with 5 sections
- **Top Navigation Bar (Desktop)**: Fixed horizontal menu
- **FAB-Style Book Button**: Prominent central action button
- **Back Buttons**: In page headers for navigation hierarchy

### Layout Patterns
- **Single Column (Mobile)**: Content flows vertically
- **Card-Based**: Information organized in rounded cards
- **Horizontal Scrolls**: For categories, products, and hero content
- **Sticky Headers**: Search bars and page titles remain visible
- **Fixed Bottom Actions**: CTA buttons and navigation

### Touch Interactions
- **Tap to Navigate**: Cards and buttons respond to touch
- **Swipe Gestures**: Horizontal scrolling for carousels
- **Active States**: Visual feedback on touch (scale, color changes)
- **Pull-to-Refresh**: Not implemented but space for future features

### Responsive Breakpoints
- **Mobile**: < 1024px (lg breakpoint in Tailwind)
- **Desktop**: ≥ 1024px
- **No Tablet-Specific**: Uses mobile styles until desktop breakpoint

---

## 📂 App Structure

### Pages
1. **Splash (/)**: Landing page
2. **Login (/login)**: Authentication page
3. **Home (/home)**: Main dashboard with featured content
4. **Services (/services)**: Service catalog and discovery
5. **Gallery (/gallery)**: Design portfolio
6. **BookingWizard (/book)**: Appointment scheduling
7. **Tracking (/tracking)**: Order tracking
8. **Chat (/chat)**: Customer support messaging
9. **Profile (/profile)**: User profile and settings
10. **Coins (/coins)**: Loyalty rewards program
11. **AddAddress (/add-address)**: Address management

### Components
- **BottomNav**: Mobile navigation bar
- **TopNav**: Desktop navigation bar
- **AddressForm**: Address input form

### Layout Wrapper
- **LayoutWithNav**: Wraps authenticated pages with navigation

---

## 🏠 Home Page (/home)

### Header (Mobile Only)
- Menu icon, "NASHALA" branding, notifications, profile avatar

### Search Bar
- Sticky search input with search icon
- Placeholder: "Search for designs, fabrics..."

### Hero Section
- Carousel of featured collections (2 slides)
- Each slide: Full-width image with overlay text
- Titles: "The Royal Affair", "Designer Spotlight"

### Services We Offer
- Grid of 8 service icons with names and prices
- Services: Suit (₹699), Anarkali (₹1499), Corset Top (₹3099), etc.
- Tapping navigates to /services

### Featured Lehengas
- Grid of bridal wear (2 items)
- Images with favorite buttons
- Tapping navigates to /gallery

### Quick Actions Card
- Prominent "Book Appointment" CTA
- Secondary "View Services" button

### Trending Blouse Designs
- Horizontal scroll of blouse designs (3 items)
- Gradient overlays with design names

---

## 📋 Services Page (/services)

### Header
- Back arrow button
- "Services" title (serif font)
- Sticky with blur backdrop

### Our Services Section
- Grid layout (2 columns mobile, 4 columns desktop)
- 9 standard tailoring services:
  1. Suit Stitching
  2. Gown Stitching
  3. Lehenga Stitching
  4. Blouse Stitching
  5. Kurti Stitching
  6. Maxi Dress Stitching
  7. Sharara Stitching
  8. Gharara Stitching
  9. Corset Top Stitching

### Custom Dress Designer Section
- Premium section with enhanced UI
- 2 specialized services:
  1. Wedding dress
  2. Custom Mehandi / Haldi dresses

### Card Design
- White background with rounded corners
- Icons: design_services (standard), brush (premium)
- Hover effects and shadows
- All cards navigate to /book for appointment scheduling

---

## 📅 Booking Wizard (/book)

### UI Components
1. **Header**: Back button, "Book Appointment" title
2. **Section Title**: "Select Date & Time" heading
3. **Calendar Component**: Monthly view with date selection
4. **Time Slot Selection**: Grid of available time slots (09:00 AM - 05:00 PM)
5. **Confirm Button**: Sticky bottom CTA

### Calendar Features
- Month navigation arrows
- Weekday headers (Su-Sa)
- Date grid with past dates disabled
- Selected date highlighted in primary color
- Only future dates selectable

### Time Slots
- 9 hourly slots from 9 AM to 5 PM
- 3-column grid layout
- Selected slot filled with secondary color (pink/rose)
- Available slots: white with border

### Validation Rules
- User MUST select a date
- User MUST select a time slot
- Confirm button disabled until both selections made
- Past dates cannot be selected

### User Flow
1. Select date from calendar
2. Choose time slot
3. Confirm button enables
4. Booking confirmed with alert
5. Redirect to home

---

## 🖼️ Gallery Page (/gallery)

### Layout
- Filter bar (horizontal scrollable category buttons)
- Product grid (2 columns mobile, 4 columns desktop)
- Product cards with images, titles, and tags
- Favorite button overlays on images

### Features
- Aspect-ratio controlled images
- Hover effects for favorite buttons
- Grid layout optimized for browsing designs

---

## 👤 Profile Page (/profile)

### Layout
- Centered large avatar
- Coins card (tappable, leads to coins page)
- Vertical list of settings/options
- Icons for each setting item

### Desktop Enhancements
- Inline coins program
- Grid layouts for rewards
- More content visibility (referrals, rewards)

---

## 💬 Chat Page (/chat)

### Layout
- Full-screen layout
- Header, message area, input (input not implemented)
- Message bubbles (left/right alignment)
- Avatar integration in bubbles

### Features
- Conversation-style messaging
- Profile images in bubbles
- Space for future input implementation

---

## 🪙 Coins & Loyalty System (/coins)

### Purpose
- Rewards program for customer loyalty
- Points system for purchases and referrals
- Redeemable rewards

### UI Features
- Points display
- Rewards catalog
- Referral system
- Transaction history

---

## 📍 Address Management (/add-address)

### Features
- Address input form
- Form validation
- Address storage for deliveries
- Integration with booking system

---

## 🔄 Service & Booking Flow

### User Flow Overview
```
Homepage → Services Page → Book Appointment (Date & Time Selection) → Confirmation
```

### Key Flow Points
- All service cards lead to appointment booking (not direct service ordering)
- Booking is for scheduling meetings with admin/tailor
- Full service details discussed during appointment
- Simple 2-step booking: date + time selection

---

## 🎨 Visual Design Details

### Colors
- Background: Cream/beige (#FAF7F0)
- Cards: White (#FFFFFF)
- Text Primary: Dark brown/primary
- Text Muted: Grey
- Icons: Primary color with 10% opacity background
- Borders: Primary color at 10% opacity

### Typography
- Section headings: Serif font, bold, text-xl
- Service names: Sans-serif, medium weight
- Descriptions: Small text, muted color

### Spacing & Layout
- Padding: p-4 (16px) on main containers
- Gap between cards: gap-4 (16px)
- Section spacing: space-y-6 (24px)
- Bottom padding: pb-24 (for navbar clearance)

---

## 📱 Mobile UI Patterns

### Page-Specific Mobile UI

#### Home Page
- Sticky header with icons
- Search bar (sticky)
- Hero carousel (90% width, snap scrolling)
- Product grids (2-column masonry)
- Action cards (full-width)
- Horizontal product lists (scrollable rows)

#### Gallery Page
- Filter bar (horizontal scroll)
- Product grid (2-column with aspect-ratio images)
- Product cards (image + title + tag + favorite overlay)

#### Booking Wizard
- Step indicator (not implemented in current code)
- Form fields (large, touch-friendly)
- Fixed continue button (bottom-aligned)

---

## 🖥️ Desktop UI Patterns

### Page-Specific Desktop UI

#### Home Page
- No mobile header (navigation via top nav)
- Hero grid (2 side-by-side featured collections)
- Product grids (4-column layout)
- Blouse designs (3-column grid instead of horizontal scroll)
- Wider spacing and margins

#### Gallery Page
- No mobile header (clean page)
- 4-column grid (more products visible)
- Larger images (better detail viewing)
- Hover effects (favorite button appears on hover)

#### Booking Wizard
- Centered layout (max-width 4xl)
- Larger padding (more space)
- Better form layout (improved spacing)

---

## 🚀 Performance & Accessibility

### Performance
- CDN resources (Tailwind, fonts, icons)
- Lazy loading (space for future implementation)
- Bundle size optimization with Vite
- Tree-shaking for unused code

### Accessibility
- Semantic HTML structure
- Focus management (keyboard navigation)
- Color contrast (high ratios)
- Touch targets (adequate size)
- Alt text for images

---

## 🔧 Development & Build

### Scripts
- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

### Dependencies
- React 19.2.3
- React DOM 19.2.3
- React Router DOM 7.10.1
- TypeScript 5.8.2
- Vite 6.2.0

### File Structure
```
/
├── components/
│   ├── AddressForm.tsx
│   ├── BottomNav.tsx
│   └── TopNav.tsx
├── pages/
│   ├── AddAddress.tsx
│   ├── BookingWizard.tsx
│   ├── Chat.tsx
│   ├── Coins.tsx
│   ├── Gallery.tsx
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Loyalty.tsx
│   ├── Profile.tsx
│   ├── Services.tsx
│   ├── Splash.tsx
│   └── Tracking.tsx
├── App.tsx
├── index.html
├── index.tsx
├── package.json
├── tsconfig.json
├── types.ts
└── vite.config.ts
```

---

## 🔮 Future Enhancements

### Potential Features
- Service ID passing to booking page
- Multi-step service wizard
- Backend API integration
- Real-time slot availability
- Payment integration
- Order tracking enhancements
- Push notifications
- Advanced search and filtering
- User reviews and ratings
- Social sharing features

---

## 📊 Current Implementation Status

### Completed Features
- ✅ Responsive UI design (mobile & desktop)
- ✅ Navigation system (bottom nav + top nav)
- ✅ Service catalog page
- ✅ Appointment booking (date/time selection)
- ✅ Basic page structure for all sections
- ✅ Design system with consistent styling
- ✅ TypeScript integration
- ✅ React Router navigation

### In Development / Planned
- 🔄 Backend API integration
- 🔄 Real user authentication
- 🔄 Database integration
- 🔄 Payment processing
- 🔄 Advanced booking features
- 🔄 Chat functionality
- 🔄 Loyalty program backend

---

*This documentation covers the complete Nashala Couture application architecture, design system, user flows, and implementation details. The app is built with modern React practices and focuses on providing an excellent mobile-first experience for tailoring service customers.*