import { memo } from "react";
import Button from "../Button/Button";

const TransactionCard = memo(({ transaction, onView, onEdit, onDelete }) => {
  console.log(`TransactionCard rendered: ${transaction.title}`);
  const isIncome = transaction.type === "income";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h3 className="break-words text-base font-semibold text-slate-800">{transaction.title}</h3>
          <p className="mt-1 text-sm text-slate-500">
            {transaction.date} <span className="px-1">·</span> {transaction.category}
          </p>
          {transaction.description && (
            <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6 text-slate-600">{transaction.description}</p>
          )}
        </div>
        <p className={`shrink-0 text-lg font-bold ${isIncome ? "text-emerald-600" : "text-rose-600"}`}>
          {isIncome ? "+" : "−"} Rs. {Number(transaction.amount).toLocaleString("en-PK")}
        </p>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${isIncome ? "bg-emerald-50 text-emerald-700" : "bg-rose-50 text-rose-700"}`}>
          {transaction.type}
        </span>
        <div className="flex flex-wrap gap-2">
          <Button text="View" onclick={() => onView(transaction.id)} className="bg-slate-600 hover:bg-slate-700" />
          <Button text="Edit" onclick={() => onEdit(transaction.id)} />
          <Button text="Delete" onclick={() => onDelete(transaction.id)} className="bg-rose-600 hover:bg-rose-700" />
        </div>
      </div>
    </article>
  );
});

export default TransactionCard;
