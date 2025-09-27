# Design Guidelines - Startup Funding Platform

## Design Approach
**Reference-Based Approach**: Drawing inspiration from professional platforms like AngelList, Crunchbase, and Linear for their clean, data-focused interfaces that build trust in financial contexts.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Light Mode: 220 15% 25% (deep blue-gray)
- Dark Mode: 220 15% 85% (light blue-gray)
- Background Light: 0 0% 98%
- Background Dark: 220 15% 8%

**Accent Colors:**
- Success: 142 76% 36% (professional green)
- Warning: 38 92% 50% (amber)
- Error: 0 84% 60% (red)

### B. Typography
- **Primary Font**: Inter (Google Fonts) for exceptional readability
- **Headings**: 600-700 weight, larger scale for hierarchy
- **Body**: 400-500 weight, 16px base with 1.6 line height
- **Data/Numbers**: 500-600 weight for emphasis

### C. Layout System
**Spacing Units**: Tailwind 4, 6, 8, 12, 16 for consistent rhythm
- Component padding: p-6, p-8
- Section margins: mb-8, mb-12
- Card spacing: gap-4, gap-6

### D. Component Library

**Core Components:**
- **Cards**: Clean white/dark backgrounds with subtle shadows, rounded corners
- **Tables**: Zebra striping, sortable headers, responsive design
- **Forms**: Floating labels, clear validation states, professional styling
- **Navigation**: Role-based sidebar with clear section delineation
- **Status Badges**: Color-coded for raise status (Draft/Live/Closed) and investment status
- **Upload Areas**: Drag-and-drop zones for pitch decks and documents

**Role-Specific Dashboards:**
- **Founders**: Raise metrics cards, investor pipeline, document management
- **Investors**: Browse grid/list view, portfolio performance, wishlist
- **Admin**: User management tables, system oversight panels

### E. Visual Hierarchy
- **High Importance**: Financial figures, raise amounts, investment status
- **Medium Importance**: Company details, user profiles, navigation
- **Low Importance**: Timestamps, secondary metadata

## Key Design Principles

1. **Trust & Professionalism**: Conservative color palette, consistent spacing, clear data presentation
2. **Role Clarity**: Distinct visual cues for each user type while maintaining cohesion
3. **Data Focus**: Tables and cards optimized for scanning financial information
4. **Mobile Responsive**: Collapsible navigation, stacked layouts, touch-friendly controls
5. **Progressive Disclosure**: Complex information revealed gradually through tabs and modals

## Images
- **No Hero Images**: This is a utility-focused platform prioritizing data and functionality
- **Company Logos**: Small, consistent sizing in startup cards and portfolio views
- **Profile Pictures**: Circular avatars for users, placeholder states for empty profiles
- **Document Thumbnails**: PDF previews for pitch decks and supporting materials

The design emphasizes clarity, trustworthiness, and efficiency - essential qualities for a financial platform handling sensitive startup and investment data.