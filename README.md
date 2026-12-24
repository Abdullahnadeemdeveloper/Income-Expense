# Income & Expense Tracker

An enhanced version of the existing React Income & Expense Tracker assignment. The existing routes and transaction workflow are retained, with dashboard calculations, search/filtering, callbacks, memoized components, and a refreshed responsive Tailwind UI.

## Run locally

1. Extract the ZIP and open this project folder in VS Code.
2. Use Node.js 22.22+ (Vite 8 / React Router 8 require a recent Node release).
3. Run `npm install`.
4. Run `npm run dev`.
5. Optional checks: `npm run lint` and `npm run build`.

## Existing features retained

- Add, view, edit, and delete income and expense transactions.
- Income and expense category lists.
- Required-field validation and positive numeric amount validation.
- Dashboard totals and transaction count.
- React Router pages and not-found handling.
- Transactions are held in React state. They reset after a browser refresh because this assignment does not use a backend or localStorage.

## Enhancements implemented

### Dashboard `useMemo`

`Home.jsx` calculates total income, total expenses, remaining balance, and transaction count in one `useMemo` call with `[transactions]` as its dependency. Search text and selected type are deliberately not dependencies, so changing either does not repeat dashboard calculations. A console message identifies when totals are calculated.

### Search and filtering `useMemo`

A second `useMemo` filters the original transaction array without mutating it. It combines the selected type (`all`, `income`, or `expense`) with a case-insensitive title search. Its dependencies are `[transactions, filter, search]`. The dashboard totals are calculated from the unfiltered source array.

### CRUD `useCallback`

`Route.jsx` defines stable `addTransaction`, `updateTransaction`, and `deleteTransaction` functions. Each uses a functional state update, avoiding stale state and unnecessary dependency arrays. These callbacks are passed to the pages through props.

### Reusable and memoized components

- `Navbar`
- `StatCard`
- `TransactionFilters`
- `TransactionList`
- `TransactionCard` (kept in `components/Row.jsx` to preserve the existing component file)
- `EmptyState`
- Existing `Button`, `Input`, `Dropdown`, `TextArea`, and `Form`

`React.memo` is used for `Navbar`, `Home`, `StatCard`, `TransactionList`, and `TransactionCard`. Console logs are included in the memoized components. A memoized component can still render when its own state/context changes or when a prop changes by reference/value; for example, a transaction card should update when its transaction object changes.

### UI

- Responsive dashboard statistic cards and transaction layout.
- Responsive navbar with a clear Add Transaction action.
- Income uses green; expenses use red.
- Search and type filters work together.
- Empty states distinguish an empty account from no matching search/filter results.
- Inputs, selects, and text areas have focus and validation styles.

## Routes

- `/` — Dashboard
- `/transaction/new` — Add transaction
- `/transaction/:id/edit` — Edit transaction
- `/transaction/:id` — View transaction
- `*` — Not found

## Suggested manual test checklist

1. Add an income transaction and confirm income, balance, and transaction count update.
2. Add an expense transaction and confirm expenses and balance update.
3. Search using uppercase/lowercase parts of a title.
4. Select Income or Expense while a search term is active; confirm both conditions apply.
5. Search for a title that does not exist; confirm the no-match message appears.
6. Clear search and select All; confirm all transactions return.
7. Edit a transaction and confirm the dashboard and list update.
8. Delete a transaction from the list and from its details page.
9. Try blank required fields, a zero amount, and a non-numeric amount.
10. Watch the console: search/filter changes should log filtering, not dashboard recalculation. In React StrictMode development, React may intentionally invoke render/calculation paths more than once to help detect side effects.

### How to compare `React.memo` before and after

1. Open the browser console and interact with the search input and filter buttons.
2. Notice that `Home` renders for its local search/filter state, while dashboard calculations do not rerun. `StatCard` should not rerender when its props are unchanged.
3. Temporarily change a memoized component export from `memo(Component)` to `Component` (or remove the `memo(...)` wrapper), save, and repeat the same interaction.
4. Compare the component render logs. Restore the `memo` wrapper after the experiment.
5. Change transaction data by adding/editing/deleting a transaction. The relevant statistics and transaction cards should update.

React StrictMode can produce extra development render/calculation logs. Compare patterns rather than expecting exactly one log per interaction.
