# Pixel & Co. - Design Agency Homepage

A modern, responsive design agency homepage built with React, TypeScript, and Tailwind CSS. This project showcases a professional website with multiple sections including hero, services, portfolio, and contact.

## Features

- **Hero Section**: Eye-catching introduction with agency branding and call-to-action buttons
- **Services Section**: Display of four core services with icons and descriptions
- **Portfolio Section**: Grid layout showcasing six recent projects with hover effects
- **Contact Section**: Functional contact form with validation and success messaging
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop screens
- **Modern UI/UX**: Clean design with smooth animations and transitions

## Tech Stack

- **React** - JavaScript library for building user interfaces
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

## Project Structure

```
src/
├── components/
│   ├── Hero.tsx          # Hero section component
│   ├── Services.tsx      # Services section with cards
│   ├── Portfolio.tsx     # Portfolio grid section
│   ├── Contact.tsx       # Contact form with validation
│   └── Footer.tsx        # Footer component
├── App.tsx               # Main app component
├── main.tsx              # Application entry point
└── index.css             # Global styles and animations
```

## Setup Instructions

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. Clone or download this project

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit:
   ```
   http://localhost:5173
   ```

### Build for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` folder.

### Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Component Details

### Hero Section
- Gradient background with subtle grid pattern
- Agency name and tagline
- Two call-to-action buttons
- Smooth fade-in animation

### Services Section
- Four service cards with icons
- Hover effects with color transitions
- Responsive grid layout
- Services include: UI/UX Design, Web Development, Branding, Digital Marketing

### Portfolio Section
- Six project cards in a responsive grid
- Image overlays with project details
- Hover effects revealing project information
- Categories and external link indicators

### Contact Section
- Form fields: Name, Email, Message
- Real-time validation
- Error messages for invalid inputs
- Success notification on submission
- Email format validation

## Validation Logic

The contact form includes:
- Required field validation
- Email format validation using regex pattern
- Real-time error clearing on user input
- Success message display for 5 seconds after submission

## Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## Design Decisions

- **Color Scheme**: Blue and slate tones for a professional, trustworthy look
- **Typography**: Clean, modern fonts with appropriate hierarchy
- **Spacing**: Consistent 8px spacing system
- **Animations**: Subtle hover effects and transitions for better UX
- **Images**: Stock photos from Pexels for portfolio projects

## Browser Support

This project supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Additional Features

- Smooth scroll behavior
- Accessible form labels and inputs
- SEO-friendly semantic HTML
- Optimized image loading
- Clean, maintainable code structure

## Future Enhancements

Potential improvements for this project:
- Add navigation menu
- Implement dark mode toggle
- Add page routing for multi-page experience
- Connect form to backend API
- Add animations library (Framer Motion)
- Implement lazy loading for images

## License

This project is open source and available for educational purposes.

---

Built with care by the Pixel & Co. team
