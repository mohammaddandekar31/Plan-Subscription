export default function Button({ children, variant = "primary", ...props }) {
  const styles =
    variant === "primary"
      ? "bg-blue-600 text-white hover:bg-blue-700"
      : "border text-gray-600 hover:bg-gray-100";

  return (
    <button
      className={`px-4 py-2 rounded transition ${styles}`}
      {...props}
    >
      {children}
    </button>
  );
}
