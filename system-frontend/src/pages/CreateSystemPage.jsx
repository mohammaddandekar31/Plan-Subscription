import { useEffect, useState } from "react";
import Modal from "../components/common/Modal";
import SystemCard from "../components/system/SystemCard";
import SystemForm from "../components/system/SystemForm";
import SystemFeatureSelector from "../components/system/SystemFeatureSelector";

import {
  fetchSystems,
  createSystem,
  fetchFeatures,
  fetchAdditionalFeatures,
} from "../api/systemApi";

// ✅ NORMALIZE SYSTEM FROM BACKEND → UI SHAPE
const normalizeSystem = (sys) => ({
  id: sys.id,
  name: sys.name,
  features: (sys.features || []).map((f) => ({
    id: f.id,
    name: f.name, // 🔥 VERY IMPORTANT
  })),
  additionalFeatures: (sys.additionalFeatures || []).map((f) => ({
    id: f.id,
    name: f.name,
  })),
});

export default function CreateSystemPage() {
  const [open, setOpen] = useState(false);
  const [systems, setSystems] = useState([]);

  const [featuresList, setFeaturesList] = useState([]);
  const [additionalFeaturesList, setAdditionalFeaturesList] = useState([]);

  const [name, setName] = useState("");
  const [features, setFeatures] = useState([]);
  const [additionalFeatures, setAdditionalFeatures] = useState([]);

  useEffect(() => {
    // 🔹 Load existing systems
    fetchSystems().then((res) =>
      setSystems(res.data.map(normalizeSystem))
    );

    // 🔹 LOAD FEATURES — THIS FIXES BLANK BARS
    fetchFeatures().then((res) =>
      setFeaturesList(
        res.data.map((f) => ({
          id: f.id,
          name: f.name, // 🔥 FIX IS HERE
        }))
      )
    );

    // 🔹 Load additional features
    fetchAdditionalFeatures().then((res) =>
      setAdditionalFeaturesList(
        res.data.map((f) => ({
          id: f.id,
          name: f.name,
        }))
      )
    );
  }, []);

  const handleSave = async () => {
    if (!name.trim()) return;

    const payload = {
      name,
      featureIds: features.map((f) => f.id),
      additionalFeatureIds: additionalFeatures.map((f) => f.id),
    };

    const res = await createSystem(payload);

    setSystems((prev) => [...prev, normalizeSystem(res.data)]);

    setOpen(false);
    setName("");
    setFeatures([]);
    setAdditionalFeatures([]);
  };

  return (
    <>
      <div className="flex justify-end mb-6">
        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Create System
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {systems.map((sys, index) => (
          <SystemCard
            key={sys.id}
            system={sys}
            index={index}
            allFeatures={featuresList}
            allAdditionalFeatures={additionalFeaturesList}
            onUpdate={(updated) =>
              setSystems((prev) =>
                prev.map((s) => (s.id === updated.id ? updated : s))
              )
            }
            onDelete={(id) =>
              setSystems((prev) => prev.filter((s) => s.id !== id))
            }
          />
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Create System">
        <SystemForm name={name} setName={setName} />

        {/* FEATURES — NOW TEXT WILL SHOW */}
        <SystemFeatureSelector
          items={featuresList}
          selected={features}
          onChange={setFeatures}
        />

        {/* ADDITIONAL FEATURES */}
        <SystemFeatureSelector
          items={additionalFeaturesList}
          selected={additionalFeatures}
          onChange={setAdditionalFeatures}
        />

        <div className="flex justify-end gap-2">
          <button
            onClick={() => setOpen(false)}
            className="px-4 py-2 border rounded"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-600 text-white rounded"
          >
            Save
          </button>
        </div>
      </Modal>
    </>
  );
}
