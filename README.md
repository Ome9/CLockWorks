# PokiDex Smart Clock

A beautiful space-themed analog clock website built with TypeScript, React, and Material-UI.

## Features

- **Traditional Circular Clock**: Classic analog clock with hour, minute, and second hands
- **Space Theme**: Dark cosmic background with twinkling stars and galaxy colors
- **Digital Time Display**: Modern digital time alongside the analog clock
- **Responsive Design**: Optimized for all screen sizes and devices
- **Material-UI Integration**: Consistent design system with custom space theme
- **TypeScript**: Full type safety and modern development experience
- **Real-time Updates**: Smooth and accurate time display with proper animations

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **UI Framework**: Material-UI (MUI) v5
- **Build Tool**: Vite
- **Styling**: CSS-in-JS with MUI's sx prop system
- **Animation**: Canvas API for smooth clock hands
- **Testing**: Vitest with React Testing Library

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn
- Modern web browser with ES2020 support

### Installation

1. Clone the repository:
```bash
git clone https://github.com/your-username/pokidex-smart-clock.git
cd pokidex-smart-clock
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run unit tests
- `npm run test:ui` - Run tests with UI

## Project Structure

```
src/
├── components/          # React components
│   ├── AnalogClock.tsx  # Main clock component with Canvas
│   ├── DigitalTime.tsx  # Digital time display
│   └── SpaceBackground.tsx # Animated space background
├── test/               # Test setup and utilities
├── App.tsx            # Main application component
├── main.tsx           # Application entry point
└── index.css          # Global styles and animations
```

## Design Features

### Space Theme
- Deep space gradient backgrounds
- Twinkling star field animations  
- Cosmic color palette (blues, corals, nebula colors)
- Glowing effects and transparency layers

### Clock Design
- Traditional analog layout with 12-hour markers
- Smooth second hand with red glow effect
- Gradient hour and minute hands
- Responsive sizing across devices
- Glass-morphism effects

### Typography
- Modern space-themed title with gradient text
- Monospace digital time display
- Proper hierarchy and spacing
- Full accessibility compliance

## Performance

- Optimized Canvas rendering for smooth animations
- Efficient React rendering with proper hooks usage  
- Code splitting and tree shaking via Vite
- Lightweight bundle size
- 60fps clock animations

## Browser Support

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+
- Mobile browsers with ES2020 support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes following the TypeScript and ESLint rules
4. Add tests for new functionality
5. Submit a pull request

## License

MIT License - see LICENSE file for details

## Acknowledgments

- Material-UI team for the excellent component library
- React team for the robust framework
- Vite team for the fast build tooling