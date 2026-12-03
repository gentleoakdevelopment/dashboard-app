# Dashboard App

An Angular dashboard application.

## Requirements

- Node.js 26.14.0 (see `.nvmrc`)
- npm (included with Node.js)

If you use [nvm](https://github.com/nvm-sh/nvm), install and select the project’s Node version from the repository root:

```bash
nvm install
nvm use
```

Otherwise, install Node.js 26.14.0 directly.

## Install dependencies

From the project root, install the locked dependencies:

```bash
npm ci
```

## Run locally

Start the Angular development server:

```bash
npm start
```

Open [http://localhost:4200](http://localhost:4200). The server reloads when source files change. Stop it with `Ctrl+C`.

## Build

Create a development build:

```bash
npm run build
```

The output is written to `dist/dashboard-app/`. To create a production build:

```bash
npm run build -- --configuration production
```

## Other project commands

```bash
npm test       # Run unit tests
npm run lint   # Lint the application
npm run e2e    # Run Playwright end-to-end tests
```
