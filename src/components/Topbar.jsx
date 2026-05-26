import React from "react";
import { Sun, Moon } from "lucide-react";
import { useLocation } from "react-router-dom";

const pageTitles = {
  "/": "Overview Kelas",
  "/monitoring": "Monitoring Sensor",
  "/kamera": "Live Camera",
  "/kontrol": "Pusat Kontrol",
};

const Topbar = ({ espOnline, darkMode, onToggleDark }) => {
  const location = useLocation();
  const title = pageTitles[location.pathname] || "RuangKu";
  const now = new Date().toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div
      className="flex items-center justify-between px-5 py-3 flex-shrink-0 transition-colors duration-300"
      style={{
        background: "var(--rk-topbar)",
        borderBottom: "0.5px solid var(--rk-border)",
      }}
    >
      <div>
        <p className="text-sm font-medium" style={{ color: "var(--rk-text)" }}>
          {title}
        </p>
        <p className="text-[11px]" style={{ color: "var(--rk-muted)" }}>
          {now}
        </p>
      </div>
      <div className="flex items-center gap-2">
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-colors duration-300"
          style={{
            background: espOnline ? "var(--rk-em-light)" : "#fef2f2",
            border: `0.5px solid ${espOnline ? "var(--rk-em-border)" : "#fca5a5"}`,
          }}
        >
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: espOnline ? "var(--rk-em)" : "#ef4444" }}
          />
          <span
            className="text-[11px] font-medium"
            style={{ color: espOnline ? "var(--rk-em-dark)" : "#991b1b" }}
          >
            {espOnline ? "Sistem online" : "Sistem offline"}
          </span>
        </div>
        <button
          onClick={onToggleDark}
          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300"
          style={{
            background: "var(--rk-em-light)",
            border: "0.5px solid var(--rk-em-border)",
          }}
        >
          {darkMode ? (
            <Sun size={14} style={{ color: "var(--rk-em)" }} />
          ) : (
            <Moon size={14} style={{ color: "var(--rk-em)" }} />
          )}
        </button>
      </div>
    </div>
  );
};

export default Topbar;
