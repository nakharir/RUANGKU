import React from "react";
import { Lightbulb, Wind, Settings } from "lucide-react";

const Kontrol = ({ data, toggleLampu, toggleKipas, toggleMode }) => {
  return (
    <div className="space-y-4 animate-in fade-in duration-500">
      <div
        className="rounded-xl p-4 flex items-center justify-between"
        style={{ background: "var(--rk-dark)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "rgba(16,185,129,0.2)" }}
          >
            <Settings
              size={18}
              style={{ color: "#10b981" }}
              className={data.mode_auto ? "animate-spin" : ""}
            />
          </div>
          <div>
            <p className="text-sm font-medium text-white">Mode operasi</p>
            <p
              className="text-[11px] mt-0.5"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              {data.mode_auto
                ? "Otomatis — mengikuti sensor"
                : "Manual — dikendalikan web"}
            </p>
          </div>
        </div>
        <button
          onClick={toggleMode}
          className="w-10 h-5 rounded-full relative flex-shrink-0 transition-all"
          style={{
            background: data.mode_auto ? "#10b981" : "rgba(255,255,255,0.2)",
          }}
        >
          <div
            className="w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all"
            style={{ left: data.mode_auto ? "calc(100% - 18px)" : "2px" }}
          />
        </button>
      </div>

      <div
        className={`grid grid-cols-1 md:grid-cols-2 gap-3 transition-opacity ${data.mode_auto ? "opacity-40 pointer-events-none" : ""}`}
      >
        <SwitchCard
          icon={<Lightbulb size={20} />}
          label="Lampu utama"
          isOn={data.lampu_status}
          toggle={toggleLampu}
        />
        <SwitchCard
          icon={<Wind size={20} />}
          label="Kipas angin"
          isOn={data.kipas_status}
          toggle={toggleKipas}
        />
      </div>

      {data.mode_auto && (
        <p className="text-xs text-center italic" style={{ color: "#ef4444" }}>
          Matikan mode otomatis untuk menggunakan saklar ini.
        </p>
      )}
    </div>
  );
};

const SwitchCard = ({ icon, label, isOn, toggle }) => (
  <div
    className="rounded-xl p-5 flex items-center justify-between transition-colors duration-300"
    style={{
      background: "var(--rk-card)",
      border: "0.5px solid var(--rk-border)",
    }}
  >
    <div className="flex items-center gap-3">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300"
        style={{
          background: isOn ? "var(--rk-em-light)" : "var(--rk-icon-off)",
          color: isOn ? "var(--rk-em)" : "var(--rk-muted)",
        }}
      >
        {icon}
      </div>
      <div>
        <p className="text-sm font-medium" style={{ color: "var(--rk-text)" }}>
          {label}
        </p>
        <p
          className="text-xs mt-0.5"
          style={{ color: isOn ? "var(--rk-em)" : "var(--rk-muted)" }}
        >
          {isOn ? "Nyala (aktif)" : "Mati (standby)"}
        </p>
      </div>
    </div>
    <button
      onClick={toggle}
      className="w-12 h-6 rounded-full relative flex-shrink-0 transition-all duration-300"
      style={{ background: isOn ? "var(--rk-em)" : "var(--rk-switch-off)" }}
    >
      <div
        className="w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all duration-300"
        style={{ left: isOn ? "calc(100% - 22px)" : "2px" }}
      />
    </button>
  </div>
);

export default Kontrol;
