import { memo } from "react";

import EmptyState from "../EmptyState/EmptyState";
import TransactionCard from "../../Row/Row";

const TransactionList = memo(({ transactions, onView, onEdit, onDelete, hasAnyTransactions, hasSearch }) => {
  console.log("TransactionList rendered");

  if (transactions.length === 0) {
    return hasAnyTransactions ? (
      <EmptyState title="No matching transactions" description="Try another search term or change the selected filter." />
    ) : (
      <EmptyState title={hasSearch ? "No matching transactions" : "No transactions yet"} description={hasSearch ? "Try a different title, or add a transaction to get started." : "Add your first income or expense to see it here."} />
    );
  }

  return (
    <div className="grid gap-3">
      {transactions.map((transaction) => (
        <TransactionCard
          key={transaction.id}
          transaction={transaction}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
});

export default TransactionList;
