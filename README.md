# Focus

A distraction-free focus website with a homescreen clock, stopwatch, and timer. Every view supports true borderless fullscreen mode.

## Features

- **Home** — live local time with quick links to the stopwatch and timer
- **Stopwatch** — start, pause, and reset with hour/minute/second display
- **Timer** — countdown timer with 5/10/25 minute presets, start, stop, and reset
- **Fullscreen** — one-click borderless fullscreen on every page (`⛶` to enter, `✕` to exit; `Escape` also exits)
- **Dark mode** — respects `prefers-color-scheme`

## Tech stack

- React 19 + Vite
- react-router-dom
- Plain CSS (CSS variables, no frameworks)

## Getting started

```bash
# install dependencies
npm install

# run dev server
npm run dev

# build for production
npm run build

# preview production build
npm run preview

# lint
npm run lint
```

## Project structure

```
index.html          # entry HTML
vite.config.js      # vite config
src/
  main.jsx          # react root
  App.jsx           # routing (home / stopwatch / timer)
  App.css           # shared styles + fullscreen rules
  index.css         # base theme / typography
  components/
    Home.jsx        # homescreen clock
    Stopwatch.jsx   # stopwatch
    Timer.jsx       # countdown timer
    FullscreenButton.jsx  # borderless fullscreen toggle
```

## Fullscreen behavior

Click the fullscreen button in the top-right corner of any page to go borderless (the page fills the whole screen with no surrounding UI). Press `Escape` or click the exit button to leave fullscreen. The button state stays in sync with the browser's actual fullscreen state via the `fullscreenchange` event.

## Live site

https://focusminute.netlify.app/

Deployed automatically to Netlify (and mirrored to GitHub Pages) from `main` via GitHub Actions.

## License

MIT