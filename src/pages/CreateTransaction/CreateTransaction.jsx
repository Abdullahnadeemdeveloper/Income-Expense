import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import { getToday } from "../../config/config";
import {
  addTransaction,
  updateTransaction,
} from "../../features/transactions/transactionSlice";
import Form from "../../components/form/Form";
import NotFound from "../NotFound/NotFound";

const CreateTransaction = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const transactions = useSelector((state) => state.transactions);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const selectedTransaction = isEdit
    ? transactions.find((item) => String(item.id) === id)
    : null;

  const [title, setTitle] = useState(selectedTransaction?.title || "");
  const [amount, setAmount] = useState(
    selectedTransaction ? String(selectedTransaction.amount) : "",
  );
  const [type, setType] = useState(selectedTransaction?.type || "");
  const [date, setDate] = useState(selectedTransaction?.date || getToday());
  const [category, setCategory] = useState(selectedTransaction?.category || "");
  const [description, setDescription] = useState(
    selectedTransaction?.description || "",
  );
  const [showError, setShowError] = useState(false);

  
  useEffect(() => {
    if (selectedTransaction) {
      setTitle(selectedTransaction.title || "");
      setAmount(String(selectedTransaction.amount ?? ""));
      setType(selectedTransaction.type || "");
      setDate(selectedTransaction.date || getToday());
      setCategory(selectedTransaction.category || "");
      setDescription(selectedTransaction.description || "");
    }
  }, [selectedTransaction]);

  if (isEdit && !selectedTransaction) {
    return <NotFound transactionNotFound />;
  }

  const handleSubmit = () => {
    if (
      title.trim() === "" ||
      amount === "" ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0 ||
      type === "" ||
      date === "" ||
      category === ""
    ) {
      setShowError(true);
      return;
    }

    const transaction = {
      id: isEdit ? selectedTransaction.id : Date.now(),
      title: title.trim(),
      amount: Number(amount),
      type,
      date,
      category,
      description,
    };

    if (isEdit) {
      dispatch(
        updateTransaction({
          id: selectedTransaction.id,
          updatedTransaction: transaction,
        }),
      );
    } else {
      dispatch(addTransaction(transaction));
    }

    navigate("/");
  };

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white px-5 py-7 shadow-sm sm:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sky-700">
        Transaction
      </p>
      <h1 className="mb-6 mt-1 text-2xl font-bold text-slate-900">
        {isEdit ? "Update Transaction" : "Create Transaction"}
      </h1>

      <Form
        title={title}
        setTitle={setTitle}
        amount={amount}
        setAmount={setAmount}
        type={type}
        setType={setType}
        date={date}
        setDate={setDate}
        category={category}
        setCategory={setCategory}
        description={description}
        setDescription={setDescription}
        handleSubmit={handleSubmit}
        showError={showError}
        buttonText={isEdit ? "Update" : "Save"}
        onCancel={() => navigate("/")}
      />
    </div>
  );
};

export default CreateTransaction;
