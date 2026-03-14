# Frontend - AI Career Platform

React + Vite frontend application for the AI Career & Local Help Platform.

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
# or
npm start
```

The app will run on `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/      # Reusable UI components
│   ├── pages/          # Page components
│   ├── services/       # API service layer
│   ├── App.jsx         # Main app component
│   ├── index.js        # Entry point
│   └── index.css       # Global styles
├── index.html          # HTML template
├── vite.config.js     # Vite configuration
└── package.json
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the frontend directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### Vite Configuration

The `vite.config.js` includes:
- React plugin
- Proxy configuration for API calls
- Port configuration (3000)

## 📦 Key Dependencies

- **react**: ^18.2.0
- **react-dom**: ^18.2.0
- **react-router-dom**: ^6.16.0
- **vite**: ^5.0.8 (dev)
- **@vitejs/plugin-react**: ^4.2.1 (dev)

## 🎨 Styling

- Each component has its own CSS file
- Global styles in `src/index.css`
- Responsive design with media queries
- Plain CSS (no CSS-in-JS or preprocessors)

## 🔌 API Integration

API calls are handled through `src/services/api.js`:
- Uses `import.meta.env.VITE_API_URL` for base URL
- JWT tokens stored in localStorage
- Automatic token injection in headers

## 🚀 Features

- Fast HMR (Hot Module Replacement) with Vite
- ES6 modules support
- Optimized production builds
- Proxy configuration for API calls
- Environment variable support

## 📝 Notes

- Vite uses ES modules by default
- Environment variables must be prefixed with `VITE_`
- Fast refresh enabled for React components
- Production builds are optimized and minified

