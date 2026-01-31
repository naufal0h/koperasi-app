import { useState } from "react";
import Sidebar from "./Sidebar";
import { Bars3Icon } from "@heroicons/react/24/outline";

export default function Layout({ page, setPage, children }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex">
      {/* MOBILE OVERLAY */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <div
        className={`fixed z-50 md:static transition-transform duration-300
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0`}
      >
        <Sidebar
          active={page}
          setActive={(p) => {
            setPage(p);
            setMobileOpen(false);
          }}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />
      </div>

      {/* CONTENT */}
      <div className="flex-1 bg-gray-100 min-h-screen md:ml-0">
        {/* TOPBAR */}
        <div className="bg-white shadow px-4 py-3 flex items-center gap-3">
          <button
            className="md:hidden"
            onClick={() => setMobileOpen(true)}
          >
            <Bars3Icon className="w-6 h-6" />
          </button>
          <h2 className="text-xl font-semibold capitalize">{page}</h2>
        </div>

        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
