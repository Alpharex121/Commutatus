# Org Hierarchy

A simple company org chart manager built with React + Vite.

## Tech Stack

- **React** + **Vite**
- **Ant Design** — UI components
- **Redux Toolkit** + **redux-persist** — state management with `localStorage` persistence

## Features

- View the full hierarchy: CEO → Department Heads → Teams → Leaders → Members
- Add, edit, and remove employees
- Move employees between teams (same department only)
- Promote a team member to team leader
- Create and rename teams (duplicate names are blocked)
- Filter employees by name, phone, or email
- Click a department or team to see all its employees in a side panel
- Data persists in the browser via `localStorage`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

The output is in the `dist/` folder — ready to deploy on Netlify, Vercel, or GitHub Pages.
