# TechStore

TechStore is a small responsive electronics shop built for the SFT6311 university front-end course. It demonstrates React components, hooks, shared context, API requests, routing, form validation, and accessible UI patterns.

## Run locally

1. Install Node.js 18 or newer and Git.
2. Run `npm install`.
3. Run `npm run dev` and open the local URL printed by Vite.
4. Run `npm test`, `npm run lint`, and `npm run build` to check the project.

## Routes

- `/` — Home and popular products
- `/products` — Searchable, filterable, sortable catalogue
- `/products/:id` — Product details and quick view
- `/favourites` — Saved products
- `/cart` — Cart and quantity controls
- `/checkout` — Validated delivery form
- `*` — Not found page

## Libraries and API

React 18, React DOM, Vite, React Router 6, Vitest, React Testing Library, ESLint, and plain CSS. Product and category information comes from the public [DummyJSON products API](https://dummyjson.com/docs/products). No API key is needed.

## Responsibilities

These are suggested ownership areas for the two students. Each owns complete requirement areas and can study the shared files together.

- **Student A:** F1 reusable components, F2 catalogue interactions, F3 effects and API lifecycle, F7 API states, F9 performance choices, F10 compound modal.
- **Student B:** F4 context and persistence, F5 routes and navigation, F6 checkout validation, F8 custom hooks, F11 responsive layout, F12 accessibility.

The initial version was generated with an AI assistant and then studied and modified by the students. Students should be prepared to explain and adapt every part of the code.
