import { NavLink } from "react-router-dom";
import {
  IoGridOutline,
  IoPeopleOutline,
  IoPersonAddOutline,
  IoInformationCircleOutline,
  IoChevronBack,
  IoChevronForward,
} from "react-icons/io5";

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onCollapse: () => void;
  onCloseMobile: () => void;
}

const navItems = [
  { to: "/", label: "Dashboard", icon: IoGridOutline },
  { to: "/students", label: "Students", icon: IoPeopleOutline },
  { to: "/add", label: "Add Student", icon: IoPersonAddOutline },
  { to: "/about", label: "About", icon: IoInformationCircleOutline },
];

const Sidebar = ({ collapsed, mobileOpen, onCollapse, onCloseMobile }: SidebarProps) => {
  return (
    <aside
      className={`fixed bottom-0 left-0 top-16 z-50 flex flex-col bg-sidebar p-3 transition-all duration-300 md:static md:z-auto md:min-h-[calc(100vh-4rem)] md:flex-shrink-0 ${
        collapsed ? "w-[72px]" : "w-64"
      } ${mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      aria-label="Main navigation"
    >
      <div
        className={`mb-4 flex items-center border-b border-white/10 pb-4 ${
          collapsed ? "justify-center" : "justify-between px-2"
        }`}
      >
        {!collapsed && (
          <span className="text-[11px] font-semibold uppercase tracking-widest text-white/40">
            Menu
          </span>
        )}
        <button
          type="button"
          onClick={onCollapse}
          className="hidden h-8 w-8 items-center justify-center rounded-lg text-white/50 transition-all duration-300 hover:bg-sidebar-hover hover:text-white md:flex"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <IoChevronForward /> : <IoChevronBack />}
        </button>
      </div>

      <nav className="flex flex-col gap-1.5">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={onCloseMobile}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 ${
                collapsed ? "justify-center" : ""
              } ${
                isActive
                  ? "bg-primary text-white shadow-lg shadow-primary/40"
                  : "text-white/60 hover:bg-sidebar-hover hover:text-white"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && !collapsed && (
                  <span className="absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-accent" />
                )}
                <Icon className="shrink-0 text-lg" />
                {!collapsed && <span>{label}</span>}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
