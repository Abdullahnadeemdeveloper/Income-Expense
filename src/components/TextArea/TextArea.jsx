
const TextArea = ({ className, value, placeholder, onChange, row = 4 }) => {
  return (
    <div className="mb-4">
      <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor="description">
        {placeholder}
      </label>
      <textarea
        id="description"
        value={value}
        placeholder="Write description (optional)"
        className={`w-full rounded border border-gray-300 bg-white px-3 py-2 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100 ${className || ""}`}
        onChange={onChange}
        rows={row}
      />
    </div>
  );
};

export default TextArea;
