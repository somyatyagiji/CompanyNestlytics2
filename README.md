# NESTLYTICS - Community Landing Page

A modern, dark-themed, neon-accented single-page website for NESTLYTICS, a youth-driven community passionate about data, AI, and innovation.

## Features

### 🎨 Design System
- **Dark Theme**: Sophisticated dark background with gradient accents
- **Glassmorphism**: Frosted glass effect on cards and components using `backdrop-filter: blur()`
- **Neon Accents**: Purple (#b026ff) and Cyan (#00e5ff) gradient colors throughout
- **Gradient Text Effects**: Animated shimmer effect on main headings
- **Responsive Design**: Fully mobile-friendly with hamburger menu

### 📱 Sections

#### Navbar
- Fixed glassmorphism navigation bar with pill-style links
- Logo "N" with gradient border and glow effect
- Responsive mobile hamburger menu
- Buttons: Join Community, Login, Sign Up
- Smooth scroll navigation

#### Hero Section
- Full-screen hero with gradient overlay
- "UNITED BY CURIOSITY" with animated gradient shimmer text
- Community mission subtext
- "Become a Member" CTA button with pulse glow animation
- Scroll-down chevron indicator with bounce animation

#### Community Expansion
- 3-column grid of city cards (Agra, Chandigarh, Your City Here)
- Glassmorphism cards with hover zoom effect
- Neon-colored tags and action buttons
- Fully responsive grid layout

#### College Network
- 3-column grid of established chapters
- Location badges on each card
- Campus-themed backgrounds
- Affiliate information display
- Explore and Contact action buttons

#### Team & Mentoring
**Meet the Team**:
- Grid of team member avatars with initials
- Names, roles, and short bios
- Supports unlimited team members with responsive grid
- Gradient avatar backgrounds

**Mentoring & Guidance**:
- 2x2 grid of FAQ-style cards
- Icons: Users, Lightbulb, Rocket, GraduationCap
- Covers: Mentoring, Guidance, Community Benefits, Student Growth

#### About Section
- Community mission statement
- Statistics: 500+ Members, 5+ Cities, 50+ Events

#### Footer
- Multiple sections with links
- Social media and legal links
- Copyright information

### 🔐 Authentication
- Modal-based login/signup system
- Triggered by Join Community, Login, and Sign Up buttons
- Clean form validation
- Toggle between login and signup modes
- Escape key to close modal

### ✨ Animations & Interactions
- Shimmer animation on gradient text
- Pulse glow animation on primary button
- Bounce animation on scroll-down chevron
- Card hover effects with scale and glow
- Smooth scroll behavior
- Intersection Observer for scroll-based animations
- Active nav link tracking

### 📱 Responsive Features
- Mobile hamburger menu
- Fluid typography scaling
- Responsive grid layouts
- Touch-friendly button sizes
- Mobile-optimized modal

## File Structure

```
NESTLYTIcS/
├── index.html          # Main HTML structure
├── style.css           # Comprehensive styling with animations
├── script.js           # Interactivity and functionality
└── README.md           # This file
```

## Color Palette

- **Primary Purple**: `#b026ff` - Main accent color
- **Primary Cyan**: `#00e5ff` - Secondary accent color
- **Dark Background**: `#0a0e27` - Primary background
- **Darker Background**: `#050812` - Section background
- **Light Text**: `#e0e0e0` - Primary text
- **Light Gray Text**: `#a0a0a0` - Secondary text
- **Glass Background**: `rgba(15, 23, 42, 0.6)` - Glassmorphism base

## Browser Support

- Chrome (Latest)
- Firefox (Latest)
- Safari (Latest)
- Edge (Latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Getting Started

1. Open `index.html` in your web browser
2. Navigate through sections using the navbar
3. Click on cards to explore communities or colleges
4. Use Join Community, Login, or Sign Up to open the auth modal
5. Interact with buttons and hover effects throughout the site

## JavaScript Features

- Mobile menu toggle with hamburger icon
- Modal dialog system for authentication
- Smooth scroll navigation
- Scroll-based animation observer
- Navbar background enhancement on scroll
- Active nav link tracking
- Email validation
- Keyboard navigation (ESC to close modal)

## Customization

### Changing Colors
Edit the CSS variables in `style.css`:
```css
:root {
    --primary-purple: #b026ff;
    --primary-cyan: #00e5ff;
    /* ... other variables ... */
}
```

### Adding Team Members
Add to the `.team-grid` in `index.html`:
```html
<div class="team-member">
    <div class="member-avatar">XX</div>
    <h4>Name</h4>
    <p class="member-role">Role</p>
    <p class="member-bio">Bio text</p>
</div>
```

### Adding More Cities/Colleges
Duplicate card-item divs and update content, following the same structure.

## Performance Optimizations

- CSS animations use GPU-accelerated transforms
- Lazy loading with Intersection Observer
- Minimal JavaScript footprint
- Efficient event delegation
- Backdrop filter for glassmorphism (hardware accelerated)

## Future Enhancements

- Backend integration for authentication
- Database for team members and cities
- Search functionality
- Event calendar
- Blog/news section
- Member profiles
- Community chat
- Analytics dashboard

## Support

For issues or feature requests, please raise an issue on the project repository.

---

**Made with ❤️ for NESTLYTICS - United by Curiosity**
