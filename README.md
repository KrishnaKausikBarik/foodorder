# Food Order

Food Order is a React 19 single-page frontend built with Vite, React Bootstrap, Bootstrap Icons, and React Router. The frontend lives at the repository root; this repository currently contains no backend service or database integration.

## Local development

From the repository root:

```sh
npm ci
npm run dev
```

## Production checks

```sh
npm run lint
npm run build
npm run preview
```

## Deploy to Vercel

Import the repository into Vercel and leave the project root directory set to the repository root. The root `vercel.json` installs and builds the Vite app, publishes its `dist` directory, and serves the SPA entry point for client-side routes. No environment variables are currently required because this codebase has no API or database connection.

The current app implements the home route. The header also links to About, Menu, Shop, Blog, and Contact paths, but matching page components do not exist in this repository yet.
