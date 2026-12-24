const Button = ({ className = "", onclick, text, disabled, type = "button" }) => (
  <button
    type={type}
    disabled={disabled}
    onClick={onclick}
    className={`rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition duration-150 hover:bg-sky-800 focus:outline-none focus:ring-4 focus:ring-sky-200 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
  >
    {text}
  </button>
);

export default Button;
