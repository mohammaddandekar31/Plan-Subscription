import Card from "../components/common/Card";

export default function Dashboard() {
  return (
    <div className="grid grid-cols-4 gap-6">
      <Card gradient="from-blue-50 to-blue-100">
        <p className="text-sm text-gray-600">Total Plans</p>
        <p className="text-2xl font-bold">5</p>
      </Card>

      <Card gradient="from-green-50 to-green-100">
        <p className="text-sm text-gray-600">Total Systems</p>
        <p className="text-2xl font-bold">12</p>
      </Card>

      <Card gradient="from-purple-50 to-purple-100">
        <p className="text-sm text-gray-600">Total Features</p>
        <p className="text-2xl font-bold">120</p>
      </Card>

      <Card gradient="from-orange-50 to-orange-100">
        <p className="text-sm text-gray-600">Features (F + A)</p>
        <p className="text-2xl font-bold">168</p>
      </Card>
    </div>
  );
}
