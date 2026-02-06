import { useEffect, useState } from "react";
import FeatureList from "../components/features/FeatureList";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";

const API_BASE = "http://localhost:62443";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("features");
  const [features, setFeatures] = useState([]);
  const [additionalFeatures, setAdditionalFeatures] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newFeature, setNewFeature] = useState("");

  // ================= LOAD DATA =================
  useEffect(() => {
    fetchFeatures();
    fetchAdditionalFeatures();
  }, []);

  const fetchFeatures = async () => {
    const res = await fetch(`${API_BASE}/api/feature/get`);
    const data = await res.json();
    setFeatures(data);
  };

  const fetchAdditionalFeatures = async () => {
    const res = await fetch(`${API_BASE}/api/additional-feature/get`);
    const data = await res.json();
    setAdditionalFeatures(data);
  };

  // ================= ADD =================
  const handleAddFeature = async () => {
    if (!newFeature.trim()) return;

    if (activeTab === "features") {
      await fetch(`${API_BASE}/api/feature/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newFeature }),
      });
      fetchFeatures();
    } else {
      await fetch(`${API_BASE}/api/additional-feature/add`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newFeature }),
      });
      fetchAdditionalFeatures();
    }

    setNewFeature("");
    setIsModalOpen(false);
  };

  // ================= DELETE =================
  const deleteFeature = async (id) => {
    await fetch(`${API_BASE}/api/feature/delete/${id}`, {
      method: "DELETE",
    });
    fetchFeatures();
  };

  const deleteAdditionalFeature = async (id) => {
    await fetch(`${API_BASE}/api/additional-feature/delete/${id}`, {
      method: "DELETE",
    });
    fetchAdditionalFeatures();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-semibold">Settings</h1>

        <Button onClick={() => setIsModalOpen(true)}>
          + Add {activeTab === "features" ? "Feature" : "Additional Feature"}
        </Button>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 mb-4 border-b">
        <button
          className={`pb-2 ${activeTab === "features"
            ? "border-b-2 border-blue-600 font-medium"
            : "text-gray-500"
            }`}
          onClick={() => setActiveTab("features")}
        >
          Features
        </button>

        <button
          className={`pb-2 ${activeTab === "additional"
            ? "border-b-2 border-blue-600 font-medium"
            : "text-gray-500"
            }`}
          onClick={() => setActiveTab("additional")}
        >
          Additional Features
        </button>
      </div>

      {/* Lists */}
      {activeTab === "features" ? (
        <FeatureList
          items={features}
          onEditItem={() => { }}
          onDeleteItem={(i) => deleteFeature(features[i].id)}
        />
      ) : (
        <FeatureList
          items={additionalFeatures}
          onEditItem={() => { }}
          onDeleteItem={(i) =>
            deleteAdditionalFeature(additionalFeatures[i].id)
          }
        />
      )}

      {/* Modal */}
      <Modal
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Add ${activeTab === "features" ? "Feature" : "Additional Feature"
          }`}
      >
        <input
          className="border px-3 py-2 rounded w-full mb-4"
          placeholder="Feature name"
          value={newFeature}
          onChange={(e) => setNewFeature(e.target.value)}
        />

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
            Cancel
          </Button>
          <Button type="button" onClick={handleAddFeature}>
            Save
          </Button>
        </div>
      </Modal>
    </div>
  );
}
