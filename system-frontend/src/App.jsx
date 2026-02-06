import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./components/layout/AdminLayout";
import Dashboard from "./pages/Dashboard";
import CreateSystemPage from "./pages/CreateSystemPage";
import Settings from "./pages/Settings";
import CreatePlanPage from "./pages/CreatePlanPage";


export default function App() {
  return (
    <BrowserRouter>
      <AdminLayout>
        <Routes>
          <Route path="/create-plan" element={<CreatePlanPage />} />
          <Route path="/" element={<Dashboard />} />
          <Route path="/create-system" element={<CreateSystemPage />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </AdminLayout>
    </BrowserRouter>
  );
}
