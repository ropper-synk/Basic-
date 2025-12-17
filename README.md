# GSK Patoda React Application

This is a React conversion of the Gram-Sansad Karyala Patoda website. The original HTML website has been converted into a modern React application with component-based architecture.

## Features

- **Responsive Design**: Mobile-first approach with responsive layout
- **Component Architecture**: Modular React components for maintainability
- **Routing**: React Router for navigation between pages
- **Modern Styling**: CSS3 with modern design patterns
- **Accessibility**: Proper semantic HTML and ARIA labels

## Project Structure

```
src/
├── components/
│   ├── Header.js          # Main header with navigation
│   ├── Header.css
│   ├── Footer.js          # Footer component
│   ├── Footer.css
│   ├── LocaleInfo.js      # Weather and location info
│   ├── LocaleInfo.css
│   ├── Documents.js       # Document list component
│   ├── Documents.css
│   ├── ImageWidget.js     # Reusable image widget
│   ├── ImageWidget.css
│   ├── Events.js          # Events component
│   └── Events.css
├── pages/
│   ├── Home.js            # Home page component
│   └── Home.css
├── App.js                 # Main app component
├── App.css
├── index.js               # Entry point
└── index.css              # Global styles
```

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Building for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Components

### Header
- Logo and branding
- Navigation menu with mobile toggle
- Search functionality
- Google Maps integration

### Home Page
- Village information and story
- Video section
- Sidebar widgets

### Sidebar Components
- **LocaleInfo**: Weather and location data
- **Documents**: PDF document links
- **ImageWidget**: Reusable image display
- **Events**: Upcoming events (currently empty)

### Footer
- Contact information
- Phone numbers
- Social media links
- Copyright information

## Styling

The application uses CSS modules and follows a mobile-first responsive design approach. Key styling features:

- Flexbox and CSS Grid for layouts
- CSS custom properties for theming
- Smooth transitions and hover effects
- Responsive breakpoints for mobile, tablet, and desktop

## Assets

Place the following images in the `public/images/` directory:

- `a.png` - Main logo
- `a_1.png` - 192x192 icon
- `a_2.png` - Apple touch icon
- `a_3.png` - 32x32 favicon
- `header-01.jpg` - Header background image
- `8-x-12-copy.jpg` - Award image
- `New-Doc-1_1.jpg` - Village map
- `d.png` - Actor photo

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes

- The application uses React 18 with functional components and hooks
- React Router is used for client-side routing
- All components are stateless functional components
- CSS is organized by component for better maintainability
- The design maintains the original website's visual identity while improving usability

## License

This project is for educational purposes. Please respect the original website's content and copyright.

