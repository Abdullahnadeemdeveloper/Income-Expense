import { useNavigate, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import Button from "../../components/Button/Button";

import { deleteTransaction } from "../../features/transactions/transactionSlice";
import NotFound from "../NotFound/NotFound";

const ViewTransaction = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const transactions = useSelector((state) => state.transactions);
  const selectedTransaction = transactions.find(
    (item) => String(item.id) === id,
  );

  if (!selectedTransaction) return <NotFound transactionNotFound />;

  const isIncome = selectedTransaction.type === "income";
  const details = [
    ["Type", selectedTransaction.type],
    ["Date", selectedTransaction.date],
    ["Category", selectedTransaction.category],
    ["Description", selectedTransaction.description || "No description"],
  ];

  const handleDelete = () => {
    dispatch(deleteTransaction(selectedTransaction.id));
    navigate("/");
  };

  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-700">Transaction details</p>
      <h1 className="mt-1 break-words text-2xl font-bold text-slate-900">{selectedTransaction.title}</h1>
      <p className={`mt-5 text-3xl font-bold ${isIncome ? "text-emerald-600" : "text-rose-600"}`}>
        {isIncome ? "+" : "−"} Rs. {Number(selectedTransaction.amount).toLocaleString("en-PK")}
      </p>
      <dl className="mt-7 divide-y divide-slate-100 rounded-xl border border-slate-100 px-4">
        {details.map(([label, value]) => (
          <div key={label} className="grid gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-4">
            <dt className="text-sm font-medium text-slate-500">{label}</dt>
            <dd className="break-words text-sm font-medium capitalize text-slate-800">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-7 flex flex-wrap gap-2">
        <Button text="Edit" onclick={() => navigate(`/transaction/${selectedTransaction.id}/edit`)} />
        <Button text="Delete" onclick={handleDelete} className="bg-rose-600 hover:bg-rose-700" />
        <Button text="Back" onclick={() => navigate("/")} className="bg-slate-600 hover:bg-slate-700" />
      </div>
    </section>
  );
};

export default ViewTransaction;
