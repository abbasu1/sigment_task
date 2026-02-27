# Sigment Mini Articles Website

A fast, reactive single-page application built with the [Sigment](https://sigment.dev/) framework.

## Features
- **About Page**: Information about the developer.
- **Articles CRUD**: Full Create, Read, Update, and Delete functionality for articles.
- **Persistence**: Data is persisted to `localStorage`, seeded from `src/data/articles.json` on first load.
- **Responsive Design**: Minimal clean CSS that works on mobile and desktop.
- **Routing**: Client-side routing with Sigment's reactive router.

## Getting Started

### Installation
```bash
npm install
```

### Running Locally
To start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173` (by default with Vite).

### Production
To build and run in production mode:
```bash
npm run build
npm run start
```
The server will run at `http://localhost:4001`.

## Routes
- `/about`: The landing page/about me section (also redirects from `/`).
- `/articles`: List of all articles with management controls.
- `/article/new`: Create a new article.
- `/article/:id`: View article details.
- `/article/edit/:id`: Edit an existing article.

## Architecture
- **Framework**: Sigment (No Virtual DOM, Fine-grained reactivity).
- **Data Layer**: `ArticleService.js` handles all CRUD logic using `localStorage`.
- **Styling**: Vanilla CSS in `src/assets/css/index.css` with a responsive layout.

## ⚡ Quick Start

1. **Clone the repository**

   ```bash
   git clone https://github.com/sigmentjs/basic-sigment-javascript-vite.git
   cd basic-sigment-javascript-vite

2. **install**

   ```bash
   npm install

3. **run dev**

   ```bash
   npm run dev

4. **build**

   ```bash
   npm run build

4. **serve locally**

   ```bash
   npm run preview
