import { memo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router";

import { clearUser } from "../../features/user/userSlice";
import Button from "../Button/Button";

const Navbar = memo(() => {
  console.log("Navbar rendered");

  const navigate = useNavigate();

  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(clearUser());

    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6 lg:px-8">

        <Link to="/" className="flex min-w-0 items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-700 text-lg font-black text-white">
            ₹
          </span>

          <span className="truncate text-base font-bold tracking-tight text-slate-900 sm:text-lg">
            Income & Expense Tracker
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <Button
            text="+ Add Transaction"
            onclick={() => navigate("/transaction/new")}
            className="shrink-0 rounded-xl px-4 py-2.5"
          />

          {user && (
            <button
              onClick={handleLogout}
              className="shrink-0 rounded-xl bg-red-600 px-4 py-2.5 font-semibold text-white transition hover:bg-red-700"
            >
              Logout
            </button>
          )}
        </div>

      </nav>
    </header>
  );
});

export default Navbar;
