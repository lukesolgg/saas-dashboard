"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaChartLine,
  FaChartBar,
  FaUsers,
  FaCog,
  FaBolt,
  FaTimes,
} from "react-icons/fa";

const navItems = [
  { href: "/", label: "Overview", icon: FaChartLine },
  { href: "/analytics", label: "Analytics", icon: FaChartBar },
  { href: "/customers", label: "Customers", icon: FaUsers },
  { href: "/settings", label: "Settings", icon: FaCog },
];

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

export default function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-[#0e0e10] border-r border-white/5 flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <FaBolt className="text-white text-sm" />
            </div>
            <span className="font-semibold text-sm tracking-tight">
              Dashly
            </span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-zinc-500 hover:text-white transition-colors cursor-pointer"
          >
            <FaTimes />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                  isActive
                    ? "bg-indigo-600/10 text-indigo-400 font-medium"
                    : "text-zinc-500 hover:text-zinc-300 hover:bg-white/[0.03]"
                }`}
              >
                <item.icon
                  size={16}
                  className={isActive ? "text-indigo-400" : ""}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Bottom section */}
        <div className="px-4 py-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
              LK
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Luke Knight</p>
              <p className="text-xs text-zinc-600 truncate">Admin</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
