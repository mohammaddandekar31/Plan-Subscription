import { useEffect, useState } from "react";

export default function PlanForm({
  systems,
  branches = [],
  onSave,
  onCancel,
  onDelete,
  initialData = null,
}) {
  const [name, setName] = useState("");
  const [actualPrice, setActualPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  const [branchType, setBranchType] = useState("");
  const [selectedSystems, setSelectedSystems] = useState([]);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || "");
      setActualPrice(initialData.actualPrice || "");
      setOfferPrice(initialData.offerPrice || "");
      setBranchType(initialData.branchType ?? initialData.branches ?? "");
      setSelectedSystems(initialData.systems?.map((s) => s.id) || []);
    }
  }, [initialData]);

  const toggleSystem = (system) => {
    setSelectedSystems((prev) =>
      prev.includes(system.id)
        ? prev.filter((id) => id !== system.id)
        : [...prev, system.id]
    );
  };

  const handleSave = () => {
    onSave({
      name,
      actualPrice,
      offerPrice,
      branchType: branchType ? Number(branchType) : null,
      systemIds: selectedSystems,
    });
  };

  return (
    <div className="space-y-4">
      <input
        className="border rounded px-4 py-2 w-full"
        placeholder="Plan Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <div className="grid grid-cols-2 gap-4">
        <input
          className="border rounded px-4 py-2"
          placeholder="Actual Price"
          value={actualPrice}
          onChange={(e) => setActualPrice(e.target.value)}
        />

        <input
          className="border rounded px-4 py-2"
          placeholder="Offer Price"
          value={offerPrice}
          onChange={(e) => setOfferPrice(e.target.value)}
        />
      </div>

      <select
        className="border rounded px-4 py-2 w-full"
        value={branchType}
        onChange={(e) => setBranchType(e.target.value)}
      >
        <option value="">Select Branch</option>
        {branches.map((b) => (
          <option key={b} value={b}>
            {b} Branch
          </option>
        ))}
      </select>

      <div>
        <h4 className="text-sm font-medium mb-2">Select Systems</h4>

        <div className="space-y-2">
          {systems.map((sys) => (
            <label key={sys.id} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={selectedSystems.includes(sys.id)}
                onChange={() => toggleSystem(sys)}
              />
              <span>{sys.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex justify-between items-center mt-6">
        {onDelete && (
          <button
            onClick={onDelete}
            className="px-4 py-2 rounded border border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
          >
            Delete Plan
          </button>
        )}

        <div className="flex gap-2">
          <button onClick={onCancel} className="px-4 py-2 rounded border">
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-4 py-2 rounded bg-blue-600 text-white"
          >
            Save Plan
          </button>
        </div>
      </div>
    </div>
  );
}
