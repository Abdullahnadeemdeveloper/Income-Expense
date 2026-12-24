import { memo, useCallback, useMemo, useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { deleteTransaction } from "../../features/transactions/transactionSlice";
import StatCard from "../../components/dashboard/StatCard/StatCard";
import TransactionFilters from "../../components/dashboard/TransactionFilters/TransactionFilters";
import TransactionList from "../../components/dashboard/TransactionList/TransactionList";


const Home = memo(() => {
  const transactions = useSelector((state) => state.transactions);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const user = useSelector((state) => state.user);
  useEffect(() => {
    if (!user) navigate("/login");
  }, [user, navigate]);

  const statistics = useMemo(() => {
    const totals = transactions.reduce(
      (acc, transaction) => {
        const amount = Number(transaction.amount) || 0;
        if (transaction.type === "income") acc.totalIncome += amount;
        if (transaction.type === "expense") acc.totalExpenses += amount;
        return acc;
      },
      { totalIncome: 0, totalExpenses: 0 },
    );

    return {
      ...totals,
      remainingBalance: totals.totalIncome - totals.totalExpenses,
      totalTransactions: transactions.length,
    };
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return transactions.filter((transaction) => {
      const matchesType = filter === "all" || transaction.type === filter;
      const matchesTitle = transaction.title
        .toLowerCase()
        .includes(normalizedSearch);
      return matchesType && matchesTitle;
    });
  }, [transactions, filter, search]);

  const handleView = useCallback(
    (id) => navigate(`/transaction/${id}`),
    [navigate],
  );
  const handleEdit = useCallback(
    (id) => navigate(`/transaction/${id}/edit`),
    [navigate],
  );
  const handleDelete = useCallback(
    (id) => dispatch(deleteTransaction(id)),
    [dispatch],
  );

  if (!user) return null;

  return (
    <section>
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-700">
            Overview
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Dashboard
          </h1>
          <p>Welcome, {user?.username}</p>
          <p className="mt-1 text-sm text-slate-500">
            A clear picture of your money, all in one place.
          </p>
        </div>
        <p className="text-sm text-slate-500">
          {statistics.totalTransactions} total transactions
        </p>
      </div>

      <div className="mb-9 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Income"
          value={statistics.totalIncome}
          tone="green"
        />
        <StatCard
          title="Total Expenses"
          value={statistics.totalExpenses}
          tone="red"
        />
        <StatCard
          title="Remaining Balance"
          value={statistics.remainingBalance}
          tone="blue"
        />
        <StatCard
          title="Total Transactions"
          value={statistics.totalTransactions}
          tone="violet"
          symbol="#"
        />
      </div>

      <div className="mb-4 flex flex-col gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Transactions</h2>
          <p className="mt-1 text-sm text-slate-500">
            Search by title or filter by transaction type.
          </p>
        </div>
        <TransactionFilters
          filter={filter}
          onFilterChange={setFilter}
          search={search}
          onSearchChange={setSearch}
        />
      </div>

      <TransactionList
        transactions={filteredTransactions}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        hasAnyTransactions={transactions.length > 0}
        hasSearch={search.trim().length > 0}
      />
    </section>
  );
});

export default Home;
