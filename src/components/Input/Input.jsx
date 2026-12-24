
const Input = ({
  className,
  value,
  placeholder,
  onChange,
  name,
  type,
  required,
  isErrorExist,
  error,
}) => {
  return (
    <div className="mb-4">
      <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor={name}>
        {placeholder}
      </label>
      <input
        id={name}
        className={`w-full rounded border bg-white px-3 py-2 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100 ${isErrorExist ? "border-red-500" : "border-gray-300"} ${className || ""}`}
        value={value}
        name={name}
        type={type || "text"}
        onChange={onChange}
        required={required}
      />
      {isErrorExist && <span className="text-sm text-red-700">{error}</span>}
    </div>
  );
};

export default Input;
