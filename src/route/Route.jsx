
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import { useDispatch, useSelector } from "react-redux";

import Home from "../pages/Home/Home";
import CreateTransaction from "../pages/CreateTransaction/CreateTransaction";
import ViewTransaction from "../pages/ViewTransaction/ViewTransaction";
import NotFound from "../pages/NotFound/NotFound";
import Navbar from "../components/Navbar/Navbar";
import Login from "../pages/Login/Login";

import { setUser } from "../features/user/userSlice";

import {
  clearTransactions,
  setTransactions,
} from "../features/transactions/transactionSlice";

const RouterContent = () => {
  const user = useSelector((state) => state.user);
  const transactions = useSelector((state) => state.transactions);

  const dispatch = useDispatch();
  const location = useLocation();

  const [loadedEmail, setLoadedEmail] = useState(null);


  useEffect(() => {
    try {
      const savedUser = JSON.parse(localStorage.getItem("user"));

      if (savedUser) {
        dispatch(setUser(savedUser));
      }
    } catch {
      localStorage.removeItem("user");
    }
  }, [dispatch]);

  
  useEffect(() => {
    if (!user) {
      dispatch(clearTransactions());
      setLoadedEmail(null);
      return;
    }

    const savedTransactions = localStorage.getItem(
      `transactions_${user.email}`
    );

    try {
      dispatch(
        setTransactions(
          savedTransactions ? JSON.parse(savedTransactions) : []
        )
      );
    } catch {
      dispatch(setTransactions([]));
    }

    setLoadedEmail(user.email);
  }, [user, dispatch]);

 
  useEffect(() => {
    if (!user || loadedEmail !== user.email) return;

    localStorage.setItem(
      `transactions_${user.email}`,
      JSON.stringify(transactions)
    );
  }, [transactions, user, loadedEmail]);

  return (
    <>
      {location.pathname !== "/login" && <Navbar />}

      <main className="mx-auto min-h-[calc(100vh-76px)] max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Home />} />
          <Route path="/transaction/new" element={<CreateTransaction />} />
          <Route path="/transaction/:id/edit" element={<CreateTransaction />} />
          <Route path="/transaction/:id" element={<ViewTransaction />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
};

const Router = () => (
  <BrowserRouter>
    <RouterContent />
  </BrowserRouter>
);

export default Router;
