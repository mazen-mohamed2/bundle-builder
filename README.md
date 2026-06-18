# Bundle Builder

## Live Demo

https://bundle-builder-chi.vercel.app/


Multi-step security system configurator built with React.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:5173`

Build for production:

```bash
npm run build
```

## Tech Stack

* React
* TypeScript
* Vite
* Tailwind CSS
* Lucide Icons

## Notes

* Product data is defined in `src/data/products.ts`.
* Camera variants maintain separate quantities.
* The review panel updates automatically when quantities change.
* "Save my system for later" stores the current configuration in localStorage and restores it on the next visit.

## If I had more time

* Add accordion animations
* Improve image loading
* Add a real checkout flow
* Add unit/integration tests
* Improve accessibility support
