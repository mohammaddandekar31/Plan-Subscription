import { useState } from "react";
import Modal from "../common/Modal";
import SystemForm from "./SystemForm";
import SystemFeatureSelector from "./SystemFeatureSelector";
import { updateSystem, deleteSystem } from "../../api/systemApi";

export default function SystemCard({
  system,
  index = 0,
  allFeatures = [],
  allAdditionalFeatures = [],
  onUpdate,
  onDelete,
}) {
  const normalizedSystem = {
    ...system,
    features: (system.features || []).map((f) => ({
      id: f.id,
      name: f.name ?? "",
    })),
    additionalFeatures: (system.additionalFeatures || []).map((f) => ({
      id: f.id,
      name: f.name ?? "",
    })),
  };

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const [name, setName] = useState(normalizedSystem.name);
  const [features, setFeatures] = useState(normalizedSystem.features);
  const [additionalFeatures, setAdditionalFeatures] = useState(
    normalizedSystem.additionalFeatures
  );

  const handleSave = async () => {
    const payload = {
      name,
      featureIds: features.map((f) => f.id),
      additionalFeatureIds: additionalFeatures.map((f) => f.id),
    };

    const res = await updateSystem(system.id, payload);
    const updated = {
      id: res.data.id,
      name: res.data.name,
      features: (res.data.features || []).map((f) => ({
        id: f.id,
        name: f.name ?? "",
      })),
      additionalFeatures: (res.data.additionalFeatures || []).map((f) => ({
        id: f.id,
        name: f.name ?? "",
      })),
    };

    onUpdate(updated);
    setEditOpen(false);
  };

  const handleDelete = async () => {
    await deleteSystem(system.id);
    onDelete(system.id);
  };

  const COLOR_VARIANTS = [
    {
      title: "text-blue-600",
      border: "hover:border-blue-500",
      button: "border-blue-500 text-blue-600 hover:bg-blue-50",
      check: "text-blue-500",
    },
    {
      title: "text-green-600",
      border: "hover:border-green-500",
      button: "border-green-500 text-green-600 hover:bg-green-50",
      check: "text-green-500",
    },
    {
      title: "text-orange-500",
      border: "hover:border-orange-400",
      button: "border-orange-400 text-orange-500 hover:bg-orange-50",
      check: "text-orange-500",
    },
    {
      title: "text-red-500",
      border: "hover:border-red-400",
      button: "border-red-400 text-red-500 hover:bg-red-50",
      check: "text-red-500",
    },
    {
      title: "text-purple-600",
      border: "hover:border-purple-500",
      button: "border-purple-500 text-purple-600 hover:bg-purple-50",
      check: "text-purple-500",
    },
  ];
  const color = COLOR_VARIANTS[index % COLOR_VARIANTS.length];

  return (
    <>
      <div
        className={`
          relative bg-white border border-gray-200 rounded-2xl p-6 w-[340px]
          transition-all duration-200 hover:shadow-md ${color.border}
        `}
      >
        <button
          onClick={() => setEditOpen(true)}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-700"
          title="Edit System"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11 5h2M15.232 5.232l3.536 3.536M4 20l4.586-1.147a2 2 0 00.94-.516L19.732 8.13a2 2 0 000-2.828l-1.414-1.414a2 2 0 00-2.828 0L5.283 14.095a2 2 0 00-.516.94L4 20z"
            />
          </svg>
        </button>

        <h3 className={`text-xl font-bold mb-3 ${color.title}`}>
          {normalizedSystem.name}
        </h3>

        <button
          onClick={() => setDropdownOpen((v) => !v)}
          className={`
            w-full border-2 rounded-xl py-2 font-medium
            flex items-center justify-center gap-2 transition
            ${color.button}
          `}
        >
          {dropdownOpen ? "Hide Features" : "Show Features"}
          <span className="text-sm">{dropdownOpen ? "▴" : "▾"}</span>
        </button>

        {dropdownOpen && (
          <div className="mt-4 space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Features</h4>
              <ul className="space-y-1 text-sm">
                {normalizedSystem.features.length ? (
                  normalizedSystem.features.map((f) => (
                    <li key={f.id} className="flex items-center gap-2">
                      <span className={color.check}>✓</span>
                      {f.name}
                    </li>
                  ))
                ) : (
                  <li>No features</li>
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Additional Features</h4>
              <ul className="space-y-1 text-sm">
                {normalizedSystem.additionalFeatures.length ? (
                  normalizedSystem.additionalFeatures.map((f) => (
                    <li key={f.id} className="flex items-center gap-2">
                      <span className={color.check}>✓</span>
                      {f.name}
                    </li>
                  ))
                ) : (
                  <li>No additional features</li>
                )}
              </ul>
            </div>
          </div>
        )}
      </div>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit System">
        <SystemForm name={name} setName={setName} />

        <SystemFeatureSelector
          items={allFeatures}
          selected={features}
          onChange={setFeatures}
        />

        <SystemFeatureSelector
          items={allAdditionalFeatures}
          selected={additionalFeatures}
          onChange={setAdditionalFeatures}
        />

        <div className="flex justify-between mt-6">
          <button
            onClick={handleDelete}
            className="border border-red-600 text-red-600 px-4 py-2 rounded"
          >
            Delete
          </button>

          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Save
          </button>
        </div>
      </Modal>
    </>
  );
}
