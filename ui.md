# Nashala Couture UI Documentation

## Tech Stack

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
- **Manrope**: Sans-serif font for body text and headings (primary font)
- **Playfair Display**: Serif font for decorative elements
- **Plus Jakarta Sans**: Display font for branding

### Typography
- **Font Hierarchy**: 
  - Headings: `font-extrabold` (800 weight) for section titles
  - Body: `font-semibold` (600 weight) for important text
  - Regular: `font-medium` (500 weight) for standard text
- **Line Heights**: Optimized with `leading-tight`, `leading-relaxed` for better readability
- **Section Titles**: Two-part styling with first word in burgundy (#8B1823) and remaining text in black for visual hierarchy

### Shadows & Elevation
- **Shadow Scale**: Enhanced depth hierarchy with multiple levels
  - `shadow-sm`: Subtle elevation for minor elements
  - `shadow-md`: Medium elevation for interactive elements
  - `shadow-lg`: Prominent elevation for cards and buttons
  - `shadow-xl`: Strong elevation for featured content
  - `shadow-2xl`: Maximum elevation for hover states
- **Colored Shadows**: `shadow-primary/10`, `shadow-primary/15` for branded depth
- **Hover Effects**: Dynamic shadow transitions with `hover:shadow-2xl` and lift animations

### Build & Development
- **Vite**: Fast HMR (Hot Module Replacement) during development
- **ES Modules**: Modern JavaScript module system
- **Import Maps**: For dependency management in production

## Mobile UI (< 1024px)

### Design Principles
- **Mobile-First**: Optimized for touch interactions
- **Thumb-Friendly**: Large touch targets (44px minimum)
- **Vertical Scrolling**: Primary navigation pattern
- **Horizontal Carousels**: For content discovery (hero, categories, products)

### Navigation
- **Bottom Navigation Bar**: Fixed at screen bottom
- **5 Main Sections**: Home, Gallery, Book, Chat, Profile
- **FAB-Style Book Button**: Prominent central action button
- **Back Buttons**: In page headers for navigation hierarchy

### Layout Patterns
- **Single Column**: Content flows vertically
- **Card-Based**: Information organized in rounded cards
- **Horizontal Scrolls**: For categories, products, and hero content
- **Sticky Headers**: Search bars and page titles remain visible
- **Fixed Bottom Actions**: CTA buttons and navigation

### Touch Interactions
- **Tap to Navigate**: Cards and buttons respond to touch
- **Swipe Gestures**: Horizontal scrolling for carousels
- **Active States**: Visual feedback on touch (scale, color changes)
- **Pull-to-Refresh**: Not implemented but space for future features

### Page-Specific Mobile UI

#### Home Page
- **Sticky Header**: Menu, title, notifications, profile icons
- **Search Bar**: Full-width sticky input with search icon
- **Hero Carousel**: 90% width cards with snap scrolling
- **Product Grids**: 2-column masonry layout
- **Action Cards**: Full-width promotional cards
- **Horizontal Product Lists**: Scrollable rows for categories

#### Gallery Page
- **Filter Bar**: Horizontal scrollable category buttons
- **Product Grid**: 2-column with aspect-ratio images
- **Product Cards**: Image, title, tag, favorite button overlay

#### Profile Page
- **Centered Avatar**: Large circular profile picture
- **Coins Card**: Tappable card leading to coins page
- **Settings List**: Vertical list of options with icons

#### Chat Page
- **Full-Screen Layout**: Header, message area, input (input not implemented)
- **Message Bubbles**: Left/right alignment for conversation
- **Avatar Integration**: Small profile images in bubbles

#### Booking Wizard
- **Step Indicator**: "Step X of 6" in header
- **Form Fields**: Large, touch-friendly inputs
- **Fixed Continue Button**: Bottom-aligned CTA
- **Progress Flow**: Linear step-by-step process

## Desktop UI (≥ 1024px)

### Design Principles
- **Content-Focused**: Wider layouts for information consumption
- **Grid Systems**: Organized content in columns
- **Hover States**: Mouse interaction feedback
- **Keyboard Navigation**: Tab order and focus management

### Navigation
- **Top Navigation Bar**: Fixed horizontal menu
- **Same 5 Sections**: Home, Gallery, Book, Chat, Profile
- **Button Style**: Rectangular buttons with icons and labels
- **Active States**: Background color changes on current page

### Layout Patterns
- **Multi-Column Grids**: 2-4 columns for content
- **Centered Content**: Max-width containers with auto margins
- **Sidebar Potential**: Space for future navigation expansion
- **Responsive Images**: Larger images and better aspect ratios

### Mouse Interactions
- **Hover Effects**: Color changes, scale transforms
- **Click Feedback**: Button press animations
- **Cursor Changes**: Pointer on interactive elements

### Page-Specific Desktop UI

#### Home Page
- **No Mobile Header**: Navigation handled by top nav
- **Hero Grid**: 2 side-by-side featured collections
- **Product Grids**: 4-column layout for lehenga cards
- **Blouse Designs**: 3-column grid instead of horizontal scroll
- **Wider Spacing**: More padding and margins for breathing room

#### Gallery Page
- **No Mobile Header**: Clean page with top nav
- **4-Column Grid**: More products visible simultaneously
- **Larger Images**: Better detail viewing
- **Hover Effects**: Favorite button appears on hover

#### Profile Page
- **No Mobile Header**: Top nav provides context
- **Inline Coins Program**: Full coins features embedded
- **Grid Layouts**: 2-column rewards grid
- **More Content**: Referrals and rewards prominently displayed

#### Booking Wizard
- **Centered Layout**: Max-width 4xl with auto margins
- **Larger Padding**: More space around content
- **Better Form Layout**: Improved spacing for desktop viewing

#### Chat Page
- **Same Layout**: Full-screen chat maintains mobile design
- **Potential for Desktop Enhancements**: Could add sidebar for chat list

## Responsive Breakpoints
- **Mobile**: < 1024px (lg breakpoint in Tailwind)
- **Desktop**: ≥ 1024px
- **No Tablet-Specific**: Uses mobile styles until desktop breakpoint

## Performance Considerations
- **CDN Resources**: Tailwind, fonts, and icons loaded from CDNs
- **Lazy Loading**: Not implemented but recommended for images
- **Bundle Size**: Minimal with Vite's tree-shaking
- **Image Optimization**: Uses Unsplash/Picsum for demo, should use optimized images

## Accessibility
- **Semantic HTML**: Proper heading hierarchy
- **Focus Management**: Keyboard navigation support
- **Color Contrast**: High contrast ratios for readability
- **Touch Targets**: Adequate size for mobile interactions
- **Alt Text**: Image descriptions for screen readers