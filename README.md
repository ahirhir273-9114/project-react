# Cars — Pixar Fan Site

A single-page React application themed around Disney·Pixar’s **Cars** trilogy. It showcases film information, cast details, looping background videos, and links to stream the movies on Disney+ Hotstar.

Built with [Create React App](https://github.com/facebook/create-react-app).

## Features

- **Home** — Full-screen looping video background with an animated slide-out menu (Framer Motion)
- **About** — Synopsis and production history of the first *Cars* film
- **Team** — Voice cast and crew profiles (Owen Wilson, Paul Newman, Bonnie Hunt, and others)
- **Cars 1 / 2 / 3** — Dedicated pages per film with embedded video, plot summaries, and “Watch Now” buttons
- **Responsive navigation** — Shared top bar with routes for Home, About, and Team; side drawer links to each film page
- **External streaming** — Outbound links to Disney+ Hotstar for each movie

## Tech Stack

| Category | Libraries |
|----------|-----------|
| UI | React 19, React DOM |
| Routing | React Router DOM 7 (`createBrowserRouter`) |
| Animation | Framer Motion |
| Icons | react-icons (`TiThMenu`, `ImCross`, `BiMoviePlay`, etc.) |
| Tooling | Create React App (`react-scripts` 5) |
| Testing | React Testing Library, Jest (via CRA) |

## Project Structure

```
project/
├── public/
│   ├── index.html          # HTML shell
│   ├── manifest.json       # PWA manifest
│   └── robots.txt
├── src/
│   ├── App.js              # Router setup and route definitions
│   ├── index.js            # React entry point
│   ├── Nav.js / Nav.css    # Top navigation bar
│   ├── Side.js / Side.css  # Home page (video + slide menu)
│   ├── About.js / About.css
│   ├── Team.js / Team.css
│   ├── Car.js / Car.css    # Cars (2006)
│   ├── Car2.js / Car2.css  # Cars 2 (2011)
│   ├── Car3.js / Car3.css  # Cars 3 (2017)
│   ├── Menu.js             # Placeholder component (unused)
│   ├── Charater.js         # Placeholder (not wired to routes)
│   └── *.mp4               # Local video assets imported by pages
├── package.json
└── README.md
```

Static media (videos and image assets referenced in components and CSS) live under `src/`. Background styling for Team and About pages is defined in their respective CSS files.

## Routes

| Path | Page | Description |
|------|------|-------------|
| `/` | Home (`Side`) | Video hero + animated side menu |
| `/about` | About | Film background and description |
| `/team` | Team | Cast and crew grid |
| `/car` | Cars (2006) | First film details + Hotstar link |
| `/car2` | Cars 2 (2011) | Sequel details + Hotstar link |
| `/car3` | Cars 3 (2017) | Third film details + Hotstar link |

The side menu on the home page also lists **CHARACTER'S**, but no route is registered for it yet (`Charater.js` is empty).

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended, v18+)
- npm (included with Node.js)

## Getting Started

### 1. Clone and install

```bash
cd project
npm install
```

If icons do not render, install the icon package (used in `Nav.js`, `Side.js`, and the Car pages but not listed in `package.json`):

```bash
npm install react-icons
```

### 2. Run the development server

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000). The app reloads when you save changes.

### 3. Production build

```bash
npm run build
```

Output is written to the `build/` folder, ready for static hosting.

### 4. Run tests

```bash
npm test
```

Runs Jest in interactive watch mode via Create React App.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start dev server on port 3000 |
| `npm run build` | Create optimized production build |
| `npm test` | Run test suite |
| `npm run eject` | Eject from CRA (irreversible) |

## Key Components

- **`App.js`** — Defines the browser router and maps paths to page components.
- **`Side.js`** — Home experience: autoplay muted video, hamburger toggle, Framer Motion drawer (`x: -385` ↔ `0`), links to `/car`, `/car2`, `/car3`, and Hotstar search.
- **`Nav.js`** — Reusable navbar with `NavLink` items for Home, About, and Team.
- **`Car.js` / `Car2.js` / `Car3.js`** — Shared layout: nav, looping video, poster area, synopsis paragraphs, and a Hotstar “Watch Now” button.

## Notes & Limitations

- **Large assets** — Multiple `.mp4` files are bundled from `src/`; clone and build times may be longer than a typical CRA app.
- **Menu.js** — Exported but empty; not used in routing.
- **Characters page** — Menu label exists; component and route are not implemented.
- **Nav on home** — `Side.js` passes `si` and `b` props to `Nav` to hide the menu icon while the drawer is open.
- **Third-party content** — Film summaries are informational; streaming links point to Disney+ Hotstar (region/account required).

## Browser Support

Production builds target browsers with >0.2% market share, excluding dead and Opera Mini, per the `browserslist` in `package.json`.

## License

This is a fan/educational project. *Cars*, character names, and related trademarks belong to Disney·Pixar. This repository is not affiliated with or endorsed by Disney or Pixar.

## Learn More

- [Create React App documentation](https://create-react-app.dev/)
- [React documentation](https://react.dev/)
- [React Router documentation](https://reactrouter.com/)
- [Framer Motion documentation](https://www.framer.com/motion/)
