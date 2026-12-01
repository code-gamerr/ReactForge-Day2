# ReactForge Dashboard

A modern, responsive project showcase dashboard built with React and Vite. This is Day 2 of the ReactForge learning series, focusing on component-based architecture and modern React development practices.

## 🌟 Features

- **Component-Based Architecture**: Modular, reusable React components
- **Responsive Design**: Fully responsive grid layout that adapts to all screen sizes
- **Interactive UI**: Smooth hover effects and transitions on project cards
- **Modern Styling**: Clean dark theme with purple accents
- **Fast Development**: Powered by Vite for lightning-fast HMR
- **Comprehensive Testing**: Full test coverage with Vitest and React Testing Library
- **CI/CD Pipeline**: Automated testing, linting, security scans, and deployment

## 🚀 Live Demo

Visit the live application: [https://code-gamerr.github.io/ReactForge-Day2/](https://code-gamerr.github.io/ReactForge-Day2/)

## 🛠️ Tech Stack

- **Framework**: React 19
- **Build Tool**: Vite 6
- **Testing**: Vitest + React Testing Library
- **Linting**: ESLint 9
- **Deployment**: GitHub Pages
- **CI/CD**: GitHub Actions

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/code-gamerr/ReactForge-Day2.git
cd ReactForge-Day2
```

2. Install dependencies:
```bash
npm install
```

## 🏃 Running Locally

### Development Server
```bash
npm run dev
```
Opens the app at [http://localhost:5173](http://localhost:5173)

### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `dist` folder

### Preview Production Build
```bash
npm run preview
```
Serves the production build locally for testing

## 🧪 Testing

### Run Tests
```bash
npm test
```

### Watch Mode
```bash
npm run test:watch
```

### Test UI
```bash
npm run test:ui
```

### Run Linter
```bash
npm run lint
```

## 📁 Project Structure

```
ReactForge-Day2/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Header component
│   │   ├── Navbar.test.jsx      # Navbar tests
│   │   ├── ProjectCard.jsx      # Project card component
│   │   └── ProjectCard.test.jsx # ProjectCard tests
│   ├── test/
│   │   └── setup.js             # Test configuration
│   ├── App.jsx                  # Main App component
│   ├── App.test.jsx             # App tests
│   ├── index.css                # Global styles
│   └── index.jsx                # App entry point
├── public/                      # Static assets
├── .github/workflows/           # CI/CD pipelines
├── index.html                   # HTML template
├── vite.config.js               # Vite configuration
├── eslint.config.js             # ESLint configuration
└── package.json                 # Dependencies and scripts
```

## 🎨 Components

### Navbar
The header component displaying the dashboard title and subtitle. Features:
- Responsive typography using CSS clamp
- Subtle shadow for depth
- Clean, centered layout

### ProjectCard
Reusable card component for displaying project information. Features:
- Hover animations with smooth transitions
- Responsive text sizing
- Flexible layout that adapts to content
- Purple gradient shadow effect

### App
Main application component that:
- Manages project data
- Implements responsive grid layout
- Coordinates component composition

## 🔒 Security

This project includes automated security scanning:
- **npm audit**: Checks for vulnerable dependencies
- **Gitleaks**: Scans for accidentally committed secrets
- **Semgrep**: Static code analysis for security issues

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is part of the ReactForge learning series and is available for educational purposes.

## 👤 Author

**Arnav Singh** ([@code-gamerr](https://github.com/code-gamerr))

## 🙏 Acknowledgments

- ReactForge learning series
- React and Vite communities
- All contributors and supporters
