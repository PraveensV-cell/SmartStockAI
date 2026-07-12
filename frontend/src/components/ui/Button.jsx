function Button({ children }) {
  return (
    <button
      className="
        bg-blue-600
        hover:bg-blue-700
        px-5
        py-3
        rounded-xl
        font-semibold
        transition-all
      "
    >
      {children}
    </button>
  );
}

export default Button;