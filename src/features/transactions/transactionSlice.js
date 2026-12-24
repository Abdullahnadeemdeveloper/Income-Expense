import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: (state, action) => {
      state.push(action.payload);
    },
    updateTransaction: (state, action) => {
      const { id, updatedTransaction } = action.payload;
      const index = state.findIndex((item) => String(item.id) === String(id));

      if (index !== -1) {
        state[index] = updatedTransaction;
      }
    },
    deleteTransaction: (state, action) => {
      return state.filter((item) => String(item.id) !== String(action.payload));
    },
    setTransactions: (_state, action) => {
      return action.payload;
    },
    clearTransactions: () => {
      return [];
    },
  },
});

export const {
  addTransaction,
  updateTransaction,
  deleteTransaction,
  setTransactions,
  clearTransactions,
} = transactionSlice.actions;

export default transactionSlice.reducer;
