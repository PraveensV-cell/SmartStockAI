import {
  LayoutDashboard,
  LineChart,
  Brain,
  Briefcase,
  Newspaper,
  Settings
} from "lucide-react";

import "../styles/sidebar.css";

const menuItems = [
  { icon: <LayoutDashboard size={20} />, name: "Dashboard" },
  { icon: <LineChart size={20} />, name: "Market" },
  { icon: <Brain size={20} />, name: "AI Prediction" },
  { icon: <Briefcase size={20} />, name: "Portfolio" },
  { icon: <Newspaper size={20} />, name: "News" },
  { icon: <Settings size={20} />, name: "Settings" },
];

function Sidebar() {
  return (
    <aside className="sidebar">

      <div className="logo">

        <span className="logo-blue">Stocker</span>

        <span className="logo-green">AI</span>

      </div>

      <div className="menu">

        {menuItems.map((item, index) => (
          <div className="menu-item" key={index}>
            {item.icon}
            <span>{item.name}</span>
          </div>
        ))}

      </div>

    </aside>
  );
}

export default Sidebar;