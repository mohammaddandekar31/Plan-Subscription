import { NavLink } from "react-router-dom";
import { Home, Settings, Layers } from "lucide-react";

export default function Sidebar() {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-full transition ${isActive
      ? "bg-white text-blue-600 shadow-md"
      : "text-white hover:bg-white/10"
    }`;

  return (
    <aside className="w-64 bg-gradient-to-b from-blue-600 to-blue-700 text-white p-4">
      <h1 className="text-xl font-bold mb-8">PJ Demo</h1>

      <nav className="space-y-2">
        <NavLink to="/" className={linkClass}>
          <Home size={18} /> Dashboard
        </NavLink>

        <NavLink to="/create-plan" className={linkClass}>
          <Settings size={18} /> Plans
        </NavLink>

        <NavLink to="/create-system" className={linkClass}>
          <Layers size={18} /> Systems
        </NavLink>

        <NavLink to="/settings" className={linkClass}>
          <Settings size={18} /> Settings
        </NavLink>

      </nav>
    </aside>
  );
}
