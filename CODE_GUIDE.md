# Code Guide

This guide uses plain language to explain the app. Props are values passed from a parent component to a child; state is a value a component remembers; context shares values across distant components.

## Files

- `index.html` — The browser page Vite loads. It contains the root element where React appears.
- `vite.config.js` — Configures Vite and Vitest, including the browser-like test environment.
- `eslint.config.js` — Enables JavaScript and React hook lint rules.
- `src/main.jsx` — Starts React and wraps the app in the router and three shared state providers (F4, F5).
- `src/App.jsx` — Defines every route and lazy-loads page files to reduce the first download (F5, F9).
- `src/styles.css` — Defines shared colors, focus outlines, layout, and responsive breakpoints (F11, F12).
- `src/hooks/useFetch.js` — Requests JSON, tracks loading and errors, and cancels an old request when the URL changes (F3, F7, F8).
- `src/hooks/useLocalStorage.js` — Reads and saves a value in browser storage so preferences survive reloads (F8).
- `src/context/ThemeContext.jsx` — Shares light/dark theme and its toggle action (F4, F8).
- `src/context/CartContext.jsx` — Shares cart contents, quantities, and update actions (F4, F8).
- `src/context/FavouritesContext.jsx` — Shares saved products and the save toggle (F4, F8).
- `src/utils/formatPrice.js` — Turns a number into a readable dollar amount (F1).
- `src/utils/products.js` — Filters products by title/category and sorts them by the selected rule (F2).
- `src/components/Header.jsx` — Shows navigation, active route, counts, and theme control. Context supplies the counts and theme (F4, F5).
- `src/components/Footer.jsx` — Shows the shared footer (F1).
- `src/components/Layout.jsx` — Places the skip link, header, route content, and footer on each page; an effect updates the theme on the document (F3, F5, F12).
- `src/components/ProductCard.jsx` — Shows one product and receives the product and button actions as props. `memo` can skip drawing an unchanged card (F1, F9).
- `src/components/ProductList.jsx` — Repeats a card for each product and passes each card its props (F1).
- `src/components/SearchBar.jsx` — Controlled title-search input; its current value and change action come from props (F1, F2).
- `src/components/CategoryFilter.jsx` — Controlled category selector (F1, F2).
- `src/components/SortSelect.jsx` — Controlled sort selector (F1, F2).
- `src/components/Spinner.jsx` — Visible loading status (F1, F7).
- `src/components/ErrorMessage.jsx` — Visible error and optional retry action (F1, F7).
- `src/components/EmptyState.jsx` — Explains that a page or search has no content (F1, F7).
- `src/components/CartItem.jsx` — Shows one cart line and calls parent actions to change or remove it (F1, F4).
- `src/components/Modal.jsx` — A dialog with `Modal.Header`, `Modal.Body`, and `Modal.Footer`; product details use it for quick view (F1, F10).
- `src/pages/HomePage.jsx` — Requests and displays a few API products (F3, F7).
- `src/pages/ProductsPage.jsx` — Requests products and categories, keeps filter controls in state, debounces typing, memoizes results, and passes stable handlers to children (F2, F3, F7, F9).
- `src/pages/ProductPage.jsx` — Requests one product by route ID and provides details and the quick-view modal (F7, F10).
- `src/pages/FavouritesPage.jsx` — Reads saved items from context and renders their cards (F4, F5).
- `src/pages/CartPage.jsx` — Reads the cart context and calculates its total (F4, F5).
- `src/pages/CheckoutPage.jsx` — Keeps form values in state, checks them, and shows success after a valid order (F6).
- `src/pages/NotFoundPage.jsx` — Gives a helpful link when a route does not exist (F5).
- `src/tests/setup.js` — Adds readable matchers to tests.
- `src/tests/utils.test.jsx` — Checks price, filtering, and sorting functions (F2).
- `src/tests/components.test.jsx` — Checks product, search, and empty-state text (F1).
- `src/tests/interactions.test.jsx` — Checks visible checkout validation and the save interaction (F2, F6).

## React hooks in this project

- `useState` remembers a changing value in one component. It holds search and form values, selected filters, modal state, and request status.
- `useEffect` runs work after a screen appears or its dependencies change. It loads API data, saves values to storage, applies the theme, and clears the search timer when needed.
- `useContext` reads shared values without passing props through every layer. The cart, favourites, and theme hooks use it.
- `useMemo` remembers the filtered and sorted array until its inputs change. This avoids repeating the list work for unrelated renders.
- `useCallback` remembers search/filter/sort handler functions so children receive stable function props.
- `useFetch` is a project hook for API loading, error, and data state. Home, catalogue, and product details use it.
- `useLocalStorage` is a project hook that keeps a value in React state and browser storage. Theme, cart, and favourites use it.
- `useParams` reads the product ID from the current route. `useTheme`, `useCart`, and `useFavourites` are small context-reading hooks.

## Why the performance choices are here

`ProductCard` uses `memo` because a catalogue can contain many cards. The catalogue uses `useMemo` because filtering and sorting depend only on four inputs. `useCallback` keeps the catalogue callbacks stable. Search uses a short timer to group fast typing. Page components use `lazy` so a visitor initially downloads only the page code needed.
