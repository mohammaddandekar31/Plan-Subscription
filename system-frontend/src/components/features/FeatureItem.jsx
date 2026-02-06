export default function FeatureItem({ name, onDelete }) {
  return (
    <div className="flex items-center justify-between px-4 py-2 border rounded-md bg-white">
      <span className="text-sm">{name}</span>

      <button
        onClick={onDelete}
        className="text-xs px-2 py-1 rounded bg-red-100 text-red-600"
      >
        Delete
      </button>
    </div>
  );
}
