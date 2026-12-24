
import Input from "../Input/Input";
import Dropdown from "../Dropdown/Dropdown";
import TextArea from "../TextArea/TextArea";
import { incomeCategories, expenseCategories } from "../../config/config";
import Button from "../Button/Button";

const Form = ({
  title,
  setTitle,
  amount,
  setAmount,
  type,
  setType,
  date,
  setDate,
  category,
  setCategory,
  description,
  setDescription,
  handleSubmit,
  showError,
  buttonText,
  onCancel,
}) => {
  const categories =
    type === "income"
      ? incomeCategories
      : type === "expense"
        ? expenseCategories
        : [];

  return (
    <div>
      <Input
        name="title"
        placeholder="Title"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
        isErrorExist={showError && title.trim() === ""}
        error="Please enter title."
        required
      />

      <Input
        name="amount"
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(event) => setAmount(event.target.value)}
        isErrorExist={showError && (amount === "" || !Number.isFinite(Number(amount)) || Number(amount) <= 0)}
        error="Amount must be greater than zero."
        required
      />

      <Dropdown
        name="type"
        placeholder="Transaction Type"
        value={type}
        onChange={(event) => {
          setType(event.target.value);
          setCategory("");
        }}
        options={["income", "expense"]}
        isErrorExist={showError && type === ""}
        error="Please select transaction type."
      />

      <Input
        name="date"
        type="date"
        placeholder="Date"
        value={date}
        onChange={(event) => setDate(event.target.value)}
        isErrorExist={showError && date === ""}
        error="Please select date."
        required
      />

      <Dropdown
        name="category"
        placeholder="Category"
        value={category}
        onChange={(event) => setCategory(event.target.value)}
        options={categories}
        isErrorExist={showError && category === ""}
        error="Please select category."
      />

      <TextArea
        placeholder="Description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        row={4}
      />

      <div className="flex flex-wrap gap-2">
        <Button text={buttonText} onclick={handleSubmit} />
        <Button
          text="Cancel"
          onclick={onCancel}
          className="bg-gray-500 hover:bg-gray-600"
        />
      </div>
    </div>
  );
};

export default Form;
