# Anthony Torres · Software Engineering Portfolio

This Next.js portfolio highlights my projects, experience, and work at the University of Puerto Rico at Mayagüez.

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The homepage is in `app/page.tsx` and its styles are in `app/style.css`.

## GitHub Pages

Set the repository’s **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. The Pages workflow builds on pushes to `main`, then publishes the `out` directory. It reads the base path from GitHub Pages, so it supports both a project URL and a site hosted at the root of a domain.

To check the static build for the current project URL locally, run:

```sh
npm run lint
NEXT_PUBLIC_BASE_PATH=/Dev-Portfolio npm run build
```

Keep the public résumé at `public/ATV-Resume.pdf` so its URL stays stable.
