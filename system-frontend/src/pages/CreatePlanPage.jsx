import { useEffect, useState } from "react";
import Modal from "../components/common/Modal";
import PlanForm from "../components/plan/PlanForm";
import PlanCard from "../components/plan/PlanCard";
import axios from "axios";

const API_BASE = "http://localhost:62443/api";

const normalizeSystem = (sys) => ({
  id: sys.id,
  name: sys.name,
  features: (sys.features || []).map((f) => ({
    id: f.id,
    name: f.name,
  })),
  additionalFeatures: (sys.additionalFeatures || []).map((f) => ({
    id: f.id,
    name: f.name,
  })),
});

const normalizeSystemIds = (value) => {
  if (Array.isArray(value)) {
    return value.map(Number).filter((v) => !Number.isNaN(v));
  }

  if (typeof value === "string") {
    return value
      .split(/[\s,]+/)
      .map(Number)
      .filter((v) => !Number.isNaN(v));
  }

  return [];
};

const normalizePlan = (plan, systems) => {
  let systemIds = normalizeSystemIds(plan.systemIds);

  if (!systemIds.length && Array.isArray(plan.systems)) {
    if (plan.systems.length && typeof plan.systems[0] !== "object") {
      systemIds = normalizeSystemIds(plan.systems);
    } else if (plan.systems.length && plan.systems[0]?.id != null) {
      systemIds = plan.systems
        .map((s) => Number(s.id))
        .filter((v) => !Number.isNaN(v));
    }
  }

  const resolvedSystems = systems.filter((sys) =>
    systemIds.includes(Number(sys.id))
  );

  return {
    ...plan,
    systemIds,
    systems: resolvedSystems,
  };
};

export default function CreatePlanPage() {
  const [open, setOpen] = useState(false);
  const [plans, setPlans] = useState([]); console.log("FINAL PLANS STATE:", plans);
  const [systems, setSystems] = useState([]);
  const [branches, setBranches] = useState([]);

  useEffect(() => {
    fetchSystems();
    fetchBranches();
  }, []);

  useEffect(() => {
    if (systems.length > 0) {
      fetchPlans();
    }
  }, [systems]);


  const fetchSystems = async () => {
    try {
      const res = await axios.get(`${API_BASE}/system/get`);
      setSystems(res.data.map(normalizeSystem));
    } catch (err) {
      console.error("Failed to fetch systems", err);
      setSystems([]);
    }
  };


  const fetchBranches = async () => {
    const res = await axios.get(`${API_BASE}/plans/branches`);
    setBranches(res.data);
  };

  const fetchPlans = async () => {
    const res = await axios.get(`${API_BASE}/plans/get`);
    const rawPlans = res.data;

    const resolvedPlans = rawPlans.map((plan) =>
      normalizePlan(plan, systems)
    );

    setPlans(resolvedPlans);
  };




  // 🔹 CREATE
  const handleSave = async (plan) => {
    try {
      const res = await axios.post(`${API_BASE}/plans/add`, plan);

      // IMPORTANT: use backend response (contains systems + features)
      setPlans([...plans, normalizePlan(res.data, systems)]);
      setOpen(false);
    } catch (err) {
      alert("Failed to save plan");
      console.error(err);
    }
  };

  // 🔹 UPDATE
  const handleUpdatePlan = async (index, updatedPlan) => {
    const id = plans[index].id;
    const res = await axios.put(`${API_BASE}/plans/${id}`, updatedPlan);

    const copy = [...plans];
    copy[index] = normalizePlan(res.data, systems);
    setPlans(copy);
  };

  // 🔹 DELETE
  const handleDeletePlan = async (index) => {
    const id = plans[index].id;
    await axios.delete(`${API_BASE}/plans/${id}`);
    setPlans(plans.filter((_, i) => i !== index));
  };

  return (
    <>
      <div className="flex justify-end mb-6">
        <button
          onClick={() => setOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Create Plan
        </button>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <PlanCard
            key={plan.id}
            plan={plan}
            index={index}
            allSystems={systems}
            branches={branches}
            onUpdate={handleUpdatePlan}
            onDelete={handleDeletePlan}
          />
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Create Plan">
        <PlanForm
          systems={systems}
          branches={branches}
          onSave={handleSave}
          onCancel={() => setOpen(false)}
        />
      </Modal>
    </>
  );
}


