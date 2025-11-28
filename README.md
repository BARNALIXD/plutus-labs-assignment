# Plutus Labs SDE Intern Assignment - MoonEX DEX Platform

A modern, responsive web application built with Next.js, TypeScript, and Tailwind CSS, implementing a complete DEX (Decentralized Exchange) platform design from Figma. This project demonstrates pixel-perfect UI implementation, API integration, and best practices for building scalable React applications.
<img width="1919" height="974" alt="image" src="https://github.com/user-attachments/assets/fe1ddb83-c8f4-4523-8ea2-313069d5ec0a" />


[🔗 View Live Demo](https://plutus-labs-assignment-kgt01r85m-barnalixds-projects.vercel.app/)


## Features

- **Pixel-Perfect Figma Implementation**: Faithfully recreates the MoonEX DEX platform design
- **Dark Theme UI**: Modern dark interface with yellow accent colors (#071624 background, yellow-400 highlights)
- **Responsive Design**: Fully responsive layouts that adapt seamlessly across mobile, tablet, and desktop devices
- **Interactive Components**: FAQ accordion, comparison tables, and hover effects
- **Type Safety**: Built with TypeScript for enhanced developer experience and fewer runtime errors
- **API Integration**: Complete data fetching implementation with loading, error, and empty states
- **Client-side Filtering**: Real-time search and filter functionality on API demo page
- **Reusable Components**: Modular, well-structured components for consistency and maintainability
- **Accessibility**: Semantic HTML and ARIA attributes for improved accessibility

## Tech Stack

- **Framework**: [Next.js 16.0.5](https://nextjs.org/) (React 19.2.0)
- **Language**: [TypeScript 5.x](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4.x](https://tailwindcss.com/)
- **Font**: [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts
- **API**: [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for demo data

## Project Structure

```
plutus-labs-assignment/
├── src/
│   ├── app/
│   │   ├── api-demo/
│   │   │   └── page.tsx          # API demonstration page
│   │   ├── layout.tsx             # Root layout with Header/Footer
│   │   ├── page.tsx               # Home page
│   │   └── globals.css            # Global styles
│   └── components/
│       ├── Header.tsx             # Navigation header
│       ├── Footer.tsx             # Site footer
│       ├── Card.tsx               # Reusable card component
│       └── Button.tsx             # Reusable button component
├── public/                        # Static assets
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm, yarn, or pnpm package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd plutus-labs-assignment
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

### Running Locally

Start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

The application will automatically reload when you make changes to the code.

### Building for Production

Create an optimized production build:

```bash
npm run build
# or
yarn build
# or
pnpm build
```

### Running Production Build

Start the production server:

```bash
npm run start
# or
yarn start
# or
pnpm start
```

### Linting

Run ESLint to check code quality:

```bash
npm run lint
# or
yarn lint
# or
pnpm lint
```

## Pages

### Home Page (`/`) - MoonEX DEX Platform

The landing page featuring:
- **Hero Section**: Large moon graphic with gradient effects, "Trusted Multi-Chain DEX Platform" headline
- **Comparison Table**: "Why MoonEX?" table comparing features with competitors (checkmarks vs crosses)
- **Features Section**: 4 feature cards showcasing Cheapest TXs, CerTIK audit, No Contract Fees, and CrossDex Support
- **FAQ Section**: Interactive accordion with expandable questions and answers
- **Dark Theme**: Navy blue background (#071624) with yellow (#FFD700) accent colors
- **Responsive Design**: Optimized for mobile, tablet, and desktop viewports

### API Demo Page (`/api-demo`)

Demonstrates API integration with:
- **Data Fetching**: Fetches posts from JSONPlaceholder API
- **Loading State**: Animated spinner during data fetch
- **Error State**: Error message with retry functionality
- **Empty State**: Message when no results match filters
- **Success State**: Grid display of posts
- **Search Filter**: Real-time search by title or body content
- **User Filter**: Filter posts by user ID
- **Results Counter**: Shows filtered vs total results

## Component Architecture

### Reusable Components

#### Button Component
- Variants: primary, secondary, outline
- Sizes: small, medium, large
- Disabled state support
- TypeScript props for type safety

#### Card Component
- Optional icon support
- Flexible content areas
- Hover effects
- Customizable styling

#### Header Component
- Sticky navigation
- Responsive mobile menu
- Smooth scroll to sections
- Hamburger menu animation

#### Footer Component
- Multi-column layout
- Responsive grid
- Copyright information
- Link organization

## Design Decisions

### Why Next.js?
- Server-side rendering (SSR) and static site generation (SSG) capabilities
- Built-in routing with App Router
- Excellent performance optimization out of the box
- Image optimization with next/image
- Great developer experience

### Why TypeScript?
- Type safety reduces bugs
- Better IDE support with autocomplete
- Self-documenting code through interfaces
- Easier refactoring and maintenance

### Why Tailwind CSS?
- Utility-first approach for rapid development
- Consistent design system
- Smaller bundle sizes with purging
- Easy responsive design
- No CSS naming conflicts

### Component Structure
- **Client Components**: Used for interactive elements (Header, API Demo)
- **Server Components**: Used for static content (default in Next.js App Router)
- **Separation of Concerns**: UI components separated from pages
- **Props Typing**: All components use TypeScript interfaces

## API Integration Details

The API demo page demonstrates best practices for data fetching:

1. **State Management**: Uses React hooks (useState, useEffect)
2. **Error Handling**: Try-catch blocks with user-friendly error messages
3. **Loading States**: Visual feedback during async operations
4. **Filtering Logic**: Separate useEffect for real-time filtering
5. **User Experience**: Clear visual states for all scenarios

## Responsive Breakpoints

The application uses Tailwind's default breakpoints:

- **Mobile**: < 640px (base styles)
- **Tablet**: 640px - 1024px (md: prefix)
- **Desktop**: > 1024px (lg: prefix)

All layouts are tested and optimized for these breakpoints.

## Accessibility Features

- Semantic HTML5 elements (header, main, footer, section, article)
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus states for interactive elements
- Color contrast following WCAG guidelines
- Alt text for images (when applicable)

## Known Trade-offs and Limitations

### Current Implementation
1. **Figma Implementation**: Complete implementation of the MoonEX DEX Platform design from the provided Figma file, including dark theme, moon graphics, comparison tables, and interactive FAQ accordion.

2. **No Backend**: Using JSONPlaceholder as a mock API. In production, this would connect to a real backend with authentication and authorization.

3. **No State Management Library**: For this small application, React's built-in state is sufficient. For larger apps, consider Redux or Zustand.

4. **No Testing**: Unit and integration tests would be added using Jest and React Testing Library in production.

5. **No Animation Library**: Uses CSS transitions. For complex animations, consider Framer Motion.

6. **No Form Validation**: The search is simple text input. For complex forms, add validation with React Hook Form and Zod.

### Future Improvements

1. **Performance**
   - Implement pagination or infinite scroll for large datasets
   - Add memoization for expensive computations
   - Lazy load components and images
   - Add caching strategy for API calls

2. **Features**
   - Add sorting functionality (by date, title, user)
   - Implement debounced search for better performance
   - Add detail view for individual posts
   - Save filter preferences to localStorage
   - Add dark mode toggle

3. **Development**
   - Add Storybook for component documentation
   - Implement comprehensive test coverage
   - Add E2E tests with Playwright
   - Set up CI/CD pipeline
   - Add commit hooks with Husky

4. **Design**
   - Update components to match exact Figma specifications
   - Add micro-interactions and animations
   - Implement skeleton loaders
   - Add more sophisticated error boundaries

5. **Accessibility**
   - Add screen reader testing
   - Implement focus trap for modals
   - Add keyboard shortcuts
   - Improve ARIA labels

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for the Plutus Labs SDE Intern assignment.

## Contact

For questions or feedback, please reach out through the appropriate channels.

---

Built with Next.js, TypeScript, and Tailwind CSS
