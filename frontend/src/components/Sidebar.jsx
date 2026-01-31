import {
  HomeIcon,
  CubeIcon,
  ClipboardDocumentListIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";

export default function Sidebar({ active, setActive, collapsed, setCollapsed }) {
  const menu = [
    { key: "dashboard", label: "Dashboard", icon: HomeIcon },
    { key: "barang", label: "Barang", icon: CubeIcon },
    { key: "transaksi", label: "Transaksi", icon: ClipboardDocumentListIcon },
  ];

  return (
    <div
      className={`bg-gray-900 text-white min-h-screen transition-all duration-300
      ${collapsed ? "w-20" : "w-64"}`}
    >
      {/* HEADER */}
      <div className="flex items-center justify-between p-4">
        {!collapsed && <h1 className="text-xl font-bold">Koperasi</h1>}
        <button onClick={() => setCollapsed(!collapsed)}>
          <Bars3Icon className="w-6 h-6" />
        </button>
      </div>

      {/* MENU */}
      <ul className="mt-4 space-y-2">
        {menu.map((m) => {
          const Icon = m.icon;
          return (
            <li key={m.key}>
              <button
                onClick={() => setActive(m.key)}
                className={`flex items-center gap-3 w-full px-4 py-2
                ${active === m.key ? "bg-blue-600" : "hover:bg-gray-700"}`}
              >
                <Icon className="w-6 h-6" />
                {!collapsed && <span>{m.label}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
