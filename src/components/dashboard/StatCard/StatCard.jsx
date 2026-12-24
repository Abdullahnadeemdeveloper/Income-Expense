import { memo } from "react";

const styles = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  red: "bg-rose-50 text-rose-700 ring-rose-100",
  blue: "bg-sky-50 text-sky-700 ring-sky-100",
  violet: "bg-violet-50 text-violet-700 ring-violet-100",
};

const StatCard = memo(({ title, value, tone = "blue", symbol = "Rs." }) => {
  console.log(`StatCard rendered: ${title}`);
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className={`mt-3 inline-flex rounded-xl px-3 py-2 text-2xl font-bold ring-1 ${styles[tone]}`}>
        {symbol} {Number(value).toLocaleString("en-PK")}
      </p>
    </article>
  );
});

export default StatCard;
