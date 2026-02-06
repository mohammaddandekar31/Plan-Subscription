export default function Card({ children, gradient = "from-blue-50 to-blue-100" }) {
  return (
    <div
      className={`rounded-xl p-6 shadow-md bg-gradient-to-br ${gradient}`}
    >
      {children}
    </div>
  );
}
