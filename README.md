# Full-Stack Agency: Boostonix Web Architecture

[![Language: JavaScript](https://img.shields.io/badge/Language-JS_/_React-F7DF1E?logo=javascript&style=flat-square)]()
[![Build: Vite](https://img.shields.io/badge/Build-Vite_Bundler-646CFF?logo=vite&style=flat-square)]()
[![Styling: Tailwind](https://img.shields.io/badge/Styling-Tailwind_CSS-38B2AC?logo=tailwind-css&style=flat-square)]()
[![Maintenance: Archived/Educational](https://img.shields.io/badge/Maintenance-Educational-blue.svg?style=flat-square)]()

## Overview
This repository houses the modern, full-stack React architecture for "Boostonix", a specialized digital agency application. Built on the ultra-fast Vite bundler, it demonstrates applied frontend SPA (Single Page Application) mechanics combined with TailwindCSS utility styling, backed by an integrated Chatbot backend service.

## Problem Statement
Standard `create-react-app` (CRA) architectures suffer from severe Webpack compilation bloat, significantly slowing down local development velocity. Furthermore, managing bespoke CSS for massive agency-level landing pages leads to unstructured specificity collisions. This repository solves these architectural bottlenecks by migrating entirely to the Vite build engine for near-instant Hot Module Replacement (HMR) and leveraging TailwindCSS to enforce a strict, utility-first design system.

## Key Features
- **Vite Build Engine:** Deprecates legacy Webpack configurations in favor of native ES modules, reducing local server boot times to under 500ms.
- **TailwindCSS Integration:** Comprehensive implementation of the `tailwind.config.js` design system, enabling rapid UI scaffolding without context-switching to external `.css` files.
- **Integrated Chatbot Backend:** A decoupled backend service (`boostonix-chatbot-backend`) designed to handle conversational AI interactions, demonstrating proper CORS and API boundary management.
- **Vercel Deployment Architecture:** Configured `vercel.json` routing rules to guarantee client-side SPA navigation does not trigger 404 errors on server-side refresh.

## Architecture

```mermaid
graph TD
    User[Web Client] --> Vercel[Vercel Edge Network]
    Vercel --> SPA[React SPA frontend]
    
    SPA --> UI[Tailwind Design System]
    SPA --> Hooks[React State Management]
    
    Hooks -->|HTTP REST| API[Chatbot Backend Engine]
    API -->|JSON Response| Hooks
```

## Technology Stack
- **Frontend:** React (JSX)
- **Bundler:** Vite
- **Styling:** TailwindCSS
- **Deployment:** Vercel
- **Testing:** Python `pytest` (JSON Configuration Validator)
- **Documentation:** GitHub Flavored Markdown (GFM)

## Project Structure
```text
boostonix-web-dev/
├── src/                         # Core React functional components
├── boostonix-chatbot-backend/   # Coupled conversational API logic
├── public/                      # Static assets and manifest binaries
├── tailwind.config.js           # Design system tokens and plugins
├── package.json                 # Node dependency orchestrator
├── tests/                       # Automated Pytest CI verification
└── README.md                    # System documentation
```

## Installation
Ensure Node.js (LTS) and `npm` are installed natively on your OS.
```bash
git clone https://github.com/anuragpareek016/boostonix-web-dev.git
cd boostonix-web-dev
cp .env.example .env
cp boostonix-chatbot-backend/.env.example boostonix-chatbot-backend/.env
npm install
```

## Usage
Initialize the Vite development server to execute the React application with active HMR:
```bash
npm run dev
```

## Examples
*Example of leveraging TailwindCSS utility classes for rapid flexbox alignment:*
```jsx
// Native UI scaffolding without external CSS files
export default function Hero() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-5xl font-bold tracking-tight">Boostonix Agency</h1>
    </div>
  )
}
```

## Screenshots
> [!NOTE]
> *Full-Stack React applications render locally via the browser engine at `localhost:5173`.*

## Visual Demonstrations
> [!NOTE]
> *Hot Module Replacement (HMR) telemetry is standardized across the Vite console output.*

## Testing
We utilize a custom Python Pytest wrapper to explicitly parse and validate the internal `package.json` configurations. This mathematically guarantees that the Node.js dependency arrays are structurally sound before the CI/CD pipeline triggers an expensive `npm install` sequence.
```bash
pytest tests/
```

## Performance Notes
- **Vercel Routing:** The `vercel.json` file contains a critical rewrite rule (`"source": "/(.*)", "destination": "/index.html"`) to ensure the Vite Single Page Application handles all dynamic route rendering, preventing the Vercel edge servers from returning 404s.

## Future Improvements
- **TypeScript Migration:** Refactor the core `src/` payload from loose `.jsx` files to strictly typed `.tsx` interfaces, enforcing robust compile-time data contracts between the frontend and the Chatbot backend.

## Contributing
This repository is primarily for personal reference and academic archival.

## License
Licensed under the MIT License.
