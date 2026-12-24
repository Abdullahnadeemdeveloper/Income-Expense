const filters = [
  { label: "All", value: "all" },
  { label: "Income", value: "income" },
  { label: "Expense", value: "expense" },
];

const TransactionFilters = ({ filter, onFilterChange, search, onSearchChange }) => (
  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex flex-wrap gap-2" aria-label="Filter transactions">
      {filters.map((item) => (
        <button
          key={item.value}
          type="button"
          onClick={() => onFilterChange(item.value)}
          aria-pressed={filter === item.value}
          className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
            filter === item.value
              ? "bg-sky-700 text-white shadow-sm"
              : "border border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-sky-700"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
    <label className="relative block w-full sm:max-w-xs">
      <span className="sr-only">Search transactions by title</span>
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">⌕</span>
      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by title..."
        className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-4 focus:ring-sky-100"
      />
    </label>
  </div>
);

export default TransactionFilters;
