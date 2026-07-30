# GifArea

GifArea is a responsive GIF discovery app for finding reactions, exploring trending content, and discovering random GIFs. It uses the GIPHY API and presents results in a polished, mobile-friendly interface.

## Features

- Search the GIPHY library by keyword or mood
- Browse currently trending GIFs
- Discover a fresh random collection on the homepage
- Load additional search and trending results
- Responsive gallery for mobile, tablet, and desktop
- Lazy-loaded GIF images with accessible titles
- Dedicated About page with client-side navigation
- Clear loading, rate-limit, and API-error states

## Built With

- React 18
- Vite 8
- Tailwind CSS 3
- Axios
- GIPHY API
- ESLint 10

## Getting Started

### Prerequisites

- Node.js `20.19+` or `22.12+`
- npm
- A GIPHY API key

### Installation

1. Clone the repository and enter the project directory.

   ```bash
   git clone <your-repository-url>
   cd P6-Giphy-Gifs
   ```

2. Install the dependencies.

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root.

   ```env
   VITE_GIPHY_API_KEY=your_giphy_api_key
   ```

4. Start the development server.

   ```bash
   npm run dev
   ```

The terminal will display the local URL, usually `http://localhost:5173`.

## Available Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create an optimized production build |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Check the source with ESLint |

## Project Structure

```text
src/
├── components/       Reusable navigation, search, routing, and GIF UI
├── pages/            Home and About pages
├── services/         GIPHY API client and request helpers
├── App.jsx           Lightweight client-side route selection
├── index.css         Tailwind layers and global visual theme
└── main.jsx          React application entry point
```

## API Notes

GifArea requests random GIFs on initial load and uses paginated requests for search and trending results. GIPHY may temporarily return HTTP `429` when the API quota is exhausted. Wait for the quota window to reset before testing again.

Environment variables prefixed with `VITE_` are included in the browser bundle. Treat the GIPHY key as a client-side key, restrict it in the GIPHY dashboard where possible, and never place private server credentials in a Vite environment variable.

## Deployment

Build the application with:

```bash
npm run build
```

Deploy the generated `dist` directory to a static hosting provider. Configure the host to serve `index.html` as the fallback for `/about` and other client-side routes.

Before deploying, add appropriate security headers through the hosting provider, including a Content Security Policy that permits requests to `https://api.giphy.com` and images from GIPHY domains.

## Verification

```bash
npm run lint
npm run build
npm audit
```

The current dependency tree passes the npm production and full dependency audits with no reported vulnerabilities.
