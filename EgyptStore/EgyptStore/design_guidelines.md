# تصميم متجر إلكتروني مصري - Design Guidelines

## Design Approach

**Reference-Based E-commerce Design**
Drawing inspiration from leading e-commerce platforms (Shopify, Noon, Amazon) while adapting for the Egyptian market. Focus on visual product showcase, seamless browsing experience, and conversion-optimized layouts.

**RTL (Right-to-Left) Implementation**
- All layouts mirror for Arabic reading direction
- Navigation flows from right to left
- Icons and directional elements reversed appropriately
- Text alignment: right-aligned for Arabic content

## Typography

**Font Families:**
- Primary Arabic: 'Cairo' or 'Tajawal' (Google Fonts) - modern, clean Arabic typeface
- Numerals: 'IBM Plex Sans Arabic' for prices and numbers
- Weights: Regular (400), Medium (500), SemiBold (600), Bold (700)

**Hierarchy:**
- Hero Headlines: text-4xl to text-6xl, font-bold
- Section Headers: text-3xl to text-4xl, font-semibold
- Product Titles: text-xl to text-2xl, font-medium
- Body Text: text-base to text-lg, font-normal
- Prices: text-2xl to text-3xl, font-bold (standout feature)
- Labels/Meta: text-sm, font-medium

## Layout System

**Spacing Framework:**
Use Tailwind units: 2, 4, 6, 8, 12, 16, 24 for consistent rhythm
- Component padding: p-4 to p-8
- Section spacing: py-12 to py-24
- Card gaps: gap-6 to gap-8
- Button padding: px-6 py-3

**Grid Patterns:**
- Product Grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-4
- Category Cards: grid-cols-2 lg:grid-cols-3
- Cart Layout: Two-column (products + summary)
- Checkout: Single column flow with sections

**Container Widths:**
- Full sections: max-w-7xl mx-auto
- Content areas: max-w-6xl
- Forms/Checkout: max-w-2xl

## Core Components

**Navigation Bar (RTL):**
- Sticky header with logo (right), search bar (center), cart icon with badge (left)
- Category mega-menu dropdown
- Account/Login link
- Breadcrumb navigation below header

**Hero Section:**
- Large hero image showcasing featured products/promotions (80vh)
- Overlay with primary CTA button (blurred background)
- Rotating banner for multiple promotions
- Search bar integration if prominent

**Category Display:**
- Large image cards with category names
- Grid layout: 2 columns mobile, 3-4 desktop
- Hover effects showing product count
- Direct navigation to category pages

**Product Cards:**
- Square product image (aspect-ratio-square)
- Product name (2 lines max with ellipsis)
- Price in bold with "ج.م" currency
- Quick "أضف للسلة" (Add to Cart) button
- Wishlist heart icon (top-left of card)
- Sale badge if discounted

**Product Detail Page:**
- Two-column: Large image gallery (right) + Details (left)
- Image carousel with thumbnails
- Price prominently displayed with old price struck through if on sale
- Quantity selector with +/- buttons
- Size/color variants if applicable
- Detailed description section
- Reviews/ratings display
- "Related Products" carousel at bottom

**Shopping Cart:**
- Slide-in panel or dedicated page
- Product rows: thumbnail, name, price, quantity controls, remove button
- Subtotal calculation
- Prominent checkout button
- "Continue Shopping" link
- Empty cart state with illustration

**Checkout Form:**
- Multi-step indicator (معلومات الشحن، المراجعة، الدفع)
- Single column form layout
- Required field indicators
- Address autocomplete suggestions
- Order summary sidebar (sticky on desktop)
- Payment method selection with icons

**Filters & Search:**
- Left sidebar (desktop) / collapsible panel (mobile)
- Category checkboxes
- Price range slider with EGP values
- Sort dropdown (السعر، الأحدث، الأكثر مبيعاً)
- Active filters display with clear option
- Results count

**Footer:**
- Multi-column: About, Customer Service, Categories, Social Media
- Newsletter signup with email input
- Payment method icons (Visa, Mastercard, Fawry, etc.)
- Copyright and links

## Images Strategy

**Image Usage:**
- Hero Section: YES - Large promotional banner with seasonal/featured products
- Category Cards: YES - Representative product images for each category
- Product Listings: YES - High-quality product photos, white/clean backgrounds
- Product Details: YES - Multiple angles gallery (4-6 images minimum)
- Promotional Banners: YES - Sale announcements, special offers throughout site
- Empty States: YES - Friendly illustrations for empty cart, no results
- Testimonials: Optional - Customer photos if available

**Image Specifications:**
- Product images: Square format, min 800x800px
- Hero banners: 1920x800px landscape
- Category images: 600x600px
- Consistent white/neutral backgrounds for product photos

## Interactions & Feedback

**Minimal Animations:**
- Smooth transitions on hover (scale, shadow)
- Cart count badge pulse when item added
- Success checkmark animation on add to cart
- Smooth scroll to top button
- Image zoom on product detail hover

**Loading States:**
- Skeleton screens for product grids
- Spinner for cart updates
- Progress indicator for checkout steps

## Trust Elements

- Security badges in footer
- Customer reviews with star ratings
- "طلبات آمنة 100%" (100% secure orders) badge
- Free shipping threshold indicator
- Return policy link prominently displayed
- Customer service phone number in header

## Accessibility

- High contrast text on backgrounds
- Focus states for keyboard navigation
- Alt text for all product images in Arabic
- ARIA labels for interactive elements
- Form validation with clear Arabic error messages
- Minimum touch target size: 44x44px for mobile

This design creates a trustworthy, conversion-optimized Egyptian e-commerce experience with excellent usability for Arabic-speaking users.