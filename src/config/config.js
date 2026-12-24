export const incomeCategories = [
  "Salary",
  "Freelancing",
  "Business",
  "Other",
];

export const expenseCategories = [
  "Food",
  "Shopping",
  "Transport",
  "Bills",
  "Education",
  "Other",
];

export const getToday = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};
