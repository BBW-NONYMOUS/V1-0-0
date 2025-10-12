import React from "react";
import { NavLink } from "react-router-dom";
import { Home, BarChart, Package, Boxes, Users } from "lucide-react";

const Sidebar = () => {
  const links = [
    { name: "Home", path: "/", icon: <Home /> },
    { name: "Dashboard", path: "/dashboard", icon: <BarChart /> },
    { name: "Product", path: "/product", icon: <Package /> },
    { name: "Inventory", path: "/inventory", icon: <Boxes /> },
    { name: "Users", path: "/users", icon: <Users /> },
  ];

  return (
    <div className="w-64 h-screen bg-gray-800 text-white flex flex-col p-4">
      <h1 className="text-2xl font-bold mb-8 text-center">My Admin</h1>
      <nav className="flex flex-col gap-4">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center gap-3 p-2 rounded-lg transition ${
                isActive ? "bg-blue-500" : "hover:bg-gray-700"
              }`
            }
          >
            {link.icon}
            <span>{link.name}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
