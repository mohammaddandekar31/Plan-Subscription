export default function SystemForm({ name, setName }) {
  return (
    <div className="mb-6">
      <input
        className="border rounded px-4 py-2 w-full"
        placeholder="System Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
}
