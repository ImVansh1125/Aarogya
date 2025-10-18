// src/admin/components/Topbar.tsx
import React from "react";
import { Bell, User, Search, LogOut } from "lucide-react";
import { Link } from "react-router-dom";

interface TopbarProps {
  onToggleSidebar?: () => void;
  onOpenLogin?: () => void;
  onLogout?: () => void;
}

export default function Topbar({ onOpenLogin, onLogout }: TopbarProps) {
  return (
    <header className="flex items-center justify-between gap-4 px-6 py-4 border-b bg-white">
      <div className="flex items-center gap-4">
        <button
          className="p-2 rounded-md hover:bg-gray-100"
          aria-label="Toggle sidebar"
          // wired up from AdminApp if needed
        >
          ☰
        </button>

        <div className="relative hidden sm:flex items-center">
          <Search className="w-4 h-4 text-gray-400 absolute left-3" />
          <input
            className="pl-10 pr-4 py-2 rounded-lg border border-gray-200 w-72 focus:outline-none focus:ring-1 focus:ring-[var(--medical-green)]"
            placeholder="Search users, reports, tests..."
            aria-label="Search"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button title="Notifications" className="p-2 rounded-md hover:bg-gray-100">
          <Bell className="w-5 h-5" />
        </button>

        <Link to="/admin/profile" className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-md hover:bg-gray-50">
          <div className="w-8 h-8 rounded-full bg-[var(--medical-green)]/10 flex items-center justify-center text-[var(--medical-green)]">
            <User className="w-4 h-4" />
          </div>
          <div className="text-sm">
            <div className="font-medium text-[var(--medical-navy)]">Admin</div>
            <div className="text-xs text-gray-500">aarogya.admin@example.com</div>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onOpenLogin?.()}
            className="px-3 py-1 rounded-md border border-gray-200 text-sm hidden md:inline"
          >
            Login
          </button>

          <button
            onClick={() => onLogout?.()}
            className="p-2 rounded-md hover:bg-gray-100"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
