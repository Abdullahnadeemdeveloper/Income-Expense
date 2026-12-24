import { configureStore } from "@reduxjs/toolkit";
import transactionReducer from "../../features/transactions/transactionSlice";
import userReducer from "../../features/user/userSlice";


export const store = configureStore({
  reducer: {
    transactions: transactionReducer,
    user: userReducer
  },
});
