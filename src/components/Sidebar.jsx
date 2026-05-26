import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Activity,
  Camera,
  Sliders,
  Zap,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const Sidebar = ({ onLogout }) => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside
        className="hidden md:flex flex-col flex-shrink-0 h-screen sticky top-0 transition-all duration-300"
        style={{
          width: collapsed ? "64px" : "176px",
          background: "var(--rk-dark)",
        }}
      >
        {/* BRAND */}
        <div
          className="flex items-center px-3 pt-5 pb-6"
          style={{ justifyContent: collapsed ? "center" : "space-between" }}
        >
          {!collapsed && (
            <div className="flex items-center gap-2.5">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{ background: "var(--rk-em)" }}
              >
                <Zap size={13} className="text-white" />
              </div>
              <div>
                <div className="text-sm font-medium text-white leading-tight">
                  RuangKu
                </div>
                <div
                  className="text-[10px] leading-tight"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                >
                  Smart Classroom
                </div>
              </div>
            </div>
          )}
          {collapsed && (
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center"
              style={{ background: "var(--rk-em)" }}
            >
              <Zap size={13} className="text-white" />
            </div>
          )}
        </div>

        {/* TOGGLE COLLAPSE BTN */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="absolute -right-3 top-6 w-6 h-6 rounded-full flex items-center justify-center z-10 transition-all"
          style={{
            background: "var(--rk-em)",
            border: "2px solid var(--rk-bg)",
          }}
        >
          {collapsed ? (
            <ChevronRight size={12} className="text-white" />
          ) : (
            <ChevronLeft size={12} className="text-white" />
          )}
        </button>

        {!collapsed && (
          <div className="px-4 mb-1">
            <p
              className="text-[9px] font-medium tracking-widest"
              style={{ color: "rgba(255,255,255,0.3)" }}
            >
              MENU
            </p>
          </div>
        )}

        <nav className="flex flex-col gap-0.5 px-2">
          <SbItem
            to="/"
            icon={<LayoutDashboard size={16} />}
            label="Dashboard"
            collapsed={collapsed}
          />
          <SbItem
            to="/monitoring"
            icon={<Activity size={16} />}
            label="Monitoring"
            collapsed={collapsed}
          />
          <SbItem
            to="/kamera"
            icon={<Camera size={16} />}
            label="Kamera"
            collapsed={collapsed}
          />
          <SbItem
            to="/kontrol"
            icon={<Sliders size={16} />}
            label="Kontrol"
            collapsed={collapsed}
          />
        </nav>

        <div
          className="mt-auto px-2 pb-4 pt-3"
          style={{ borderTop: "0.5px solid rgba(255,255,255,0.08)" }}
        >
          <button
            onClick={onLogout}
            className="w-full flex items-center rounded-lg px-3 py-2.5 transition-all"
            style={{
              gap: collapsed ? 0 : "10px",
              justifyContent: collapsed ? "center" : "flex-start",
              color: "rgba(255,255,255,0.4)",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(255,255,255,0.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "transparent")
            }
          >
            <LogOut size={16} style={{ flexShrink: 0 }} />
            {!collapsed && <span className="text-xs">Keluar</span>}
          </button>
        </div>
      </aside>

      {/* MOBILE BOTTOM NAV */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around px-2 py-2 shadow-lg"
        style={{ background: "var(--rk-dark)" }}
      >
        <MobileItem
          to="/"
          icon={<LayoutDashboard size={19} />}
          label="Dashboard"
        />
        <MobileItem
          to="/monitoring"
          icon={<Activity size={19} />}
          label="Monitor"
        />
        <MobileItem to="/kamera" icon={<Camera size={19} />} label="Kamera" />
        <MobileItem
          to="/kontrol"
          icon={<Sliders size={19} />}
          label="Kontrol"
        />
        <button
          onClick={onLogout}
          className="flex flex-col items-center gap-1 px-3 py-1 rounded-xl text-[10px] font-medium"
          style={{ color: "rgba(255,255,255,0.4)" }}
        >
          <LogOut size={19} />
          Keluar
        </button>
      </nav>
    </>
  );
};

const SbItem = ({ to, icon, label, collapsed }) => (
  <NavLink
    to={to}
    title={collapsed ? label : undefined}
    className={({ isActive }) =>
      `flex items-center rounded-lg py-2.5 transition-all ${isActive ? "text-white" : "hover:bg-white/5"}`
    }
    style={({ isActive }) => ({
      background: isActive ? "var(--rk-em)" : "transparent",
      color: isActive ? "white" : "rgba(255,255,255,0.45)",
      paddingLeft: collapsed ? 0 : "12px",
      paddingRight: collapsed ? 0 : "12px",
      justifyContent: collapsed ? "center" : "flex-start",
      gap: collapsed ? 0 : "10px",
    })}
  >
    <span style={{ flexShrink: 0 }}>{icon}</span>
    {!collapsed && <span className="text-xs font-medium">{label}</span>}
  </NavLink>
);

const MobileItem = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex flex-col items-center gap-1 px-3 py-1 rounded-xl text-[10px] font-medium transition-all`
    }
    style={({ isActive }) => ({
      color: isActive ? "var(--rk-em)" : "rgba(255,255,255,0.4)",
    })}
  >
    {icon}
    {label}
  </NavLink>
);

export default Sidebar;
