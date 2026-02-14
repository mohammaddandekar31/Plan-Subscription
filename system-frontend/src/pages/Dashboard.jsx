import { useEffect, useState } from "react";
import Card from "../components/common/Card";

const API_BASE = "http://localhost:62443/api";

export default function Dashboard() {
  const [counts, setCounts] = useState({
    plans: 0,
    systems: 0,
    features: 0,
    additionalFeatures: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadCounts = async () => {
      try {
        setLoading(true);
        const [plansRes, systemsRes, featuresRes, additionalRes] = await Promise.all([
          fetch(`${API_BASE}/plans/get`),
          fetch(`${API_BASE}/system/get`),
          fetch(`${API_BASE}/feature/get`),
          fetch(`${API_BASE}/additional-feature/get`),
        ]);

        const [plans, systems, features, additionalFeatures] = await Promise.all([
          plansRes.json(),
          systemsRes.json(),
          featuresRes.json(),
          additionalRes.json(),
        ]);

        setCounts({
          plans: Array.isArray(plans) ? plans.length : 0,
          systems: Array.isArray(systems) ? systems.length : 0,
          features: Array.isArray(features) ? features.length : 0,
          additionalFeatures: Array.isArray(additionalFeatures) ? additionalFeatures.length : 0,
        });
      } catch (err) {
        console.error("Failed to fetch dashboard counts", err);
      } finally {
        setLoading(false);
      }
    };

    loadCounts();
  }, []);

  const totalFeatures = counts.features + counts.additionalFeatures;

  return (
    <div className="grid grid-cols-5 gap-6">
      <Card gradient="from-blue-50 to-blue-100">
        <p className="text-sm text-gray-600">Total Plans</p>
        <p className="text-2xl font-bold">{loading ? "..." : counts.plans}</p>
      </Card>

      <Card gradient="from-green-50 to-green-100">
        <p className="text-sm text-gray-600">Total Systems</p>
        <p className="text-2xl font-bold">{loading ? "..." : counts.systems}</p>
      </Card>

      <Card gradient="from-purple-50 to-purple-100">
        <p className="text-sm text-gray-600">Total Features</p>
        <p className="text-2xl font-bold">{loading ? "..." : counts.features}</p>
      </Card>

      <Card gradient="from-pink-50 to-pink-100">
        <p className="text-sm text-gray-600">Total Additional Features</p>
        <p className="text-2xl font-bold">{loading ? "..." : counts.additionalFeatures}</p>
      </Card>

      <Card gradient="from-orange-50 to-orange-100">
        <p className="text-sm text-gray-600">Features (F + A)</p>
        <p className="text-2xl font-bold">{loading ? "..." : totalFeatures}</p>
      </Card>
    </div>
  );
}
