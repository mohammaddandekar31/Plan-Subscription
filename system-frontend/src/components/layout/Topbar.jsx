import { User } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-16 bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg flex items-center justify-between px-8">
      <div className="flex items-center gap-3">
      </div>
      
      <h2 className="text-white text-lg font-semibold">Only Academy</h2>
      
      <div className="flex items-center gap-4">
        <User className="text-white w-6 h-6" />
      </div>
    </header>
  );
}
