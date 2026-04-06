import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Clients", path: "/clients" },
    { name: "Projects", path: "/project" },
    { name: "Time Tracker", path: "/timetracker" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-jet-black p-6">
      <nav className="flex flex-col gap-4 text-white text-xl font-fjord">
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `px-4 py-2 rounded-xl transition ${
                isActive
                  ? "bg-coral-glow text-white font-semibold"
                  : "hover:bg-white/10"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
