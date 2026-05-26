import React, { useState } from "react";
import {
  Thermometer,
  Droplets,
  Sun,
  Moon,
  Users,
  UserX,
  Lightbulb,
  Wind,
  WifiOff,
} from "lucide-react";

const Dashboard = ({ data, toggleLampu, toggleKipas }) => {
  const statusCahaya = data.ldr > 1800 ? "Gelap" : "Terang";
  const statusPir = data.pir === 1 ? "Ada Orang" : "Tidak Ada Orang";

  return (
    <div className="flex flex-col gap-4 h-full animate-in fade-in duration-500">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <SensorCard
          icon={<Thermometer size={20} />}
          iconBg="#fff7ed"
          iconColor="#ea580c"
          label="Suhu ruangan"
          value={data.suhu}
          unit="°C"
          badge="+0.3°"
          badgeBg="#fff7ed"
          badgeColor="#c2410c"
          barColor="#f97316"
          barWidth="60%"
        />
        <SensorCard
          icon={<Droplets size={20} />}
          iconBg="#eff6ff"
          iconColor="#2563eb"
          label="Kelembapan"
          value={data.kelembapan}
          unit="%"
          badge="Normal"
          badgeBg="#eff6ff"
          badgeColor="#1d4ed8"
          barColor="#3b82f6"
          barWidth={`${Math.min(data.kelembapan, 100)}%`}
        />
        <SensorCard
          icon={
            statusCahaya === "Terang" ? <Sun size={20} /> : <Moon size={20} />
          }
          iconBg={statusCahaya === "Terang" ? "#fefce8" : "#ede9fe"}
          iconColor={statusCahaya === "Terang" ? "#ca8a04" : "#7c3aed"}
          label="Intensitas cahaya"
          value={data.ldr}
          unit="ADC"
          badge={statusCahaya}
          badgeBg={statusCahaya === "Terang" ? "#fef9c3" : "#ede9fe"}
          badgeColor={statusCahaya === "Terang" ? "#854d0e" : "#5b21b6"}
          barColor={statusCahaya === "Terang" ? "#eab308" : "#8b5cf6"}
          barWidth={statusCahaya === "Terang" ? "30%" : "90%"}
        />
        <PirCard statusPir={statusPir} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-3 flex-1">
        <CameraCard />

        <div
          className="lg:col-span-2 rounded-xl p-4 flex flex-col gap-3 transition-colors duration-300"
          style={{
            background: "var(--rk-card)",
            border: "0.5px solid var(--rk-border)",
          }}
        >
          <p
            className="text-sm font-medium"
            style={{ color: "var(--rk-text)" }}
          >
            Kontrol cepat
          </p>

          <div
            className="flex items-center justify-between px-4 py-3 rounded-xl transition-colors duration-300"
            style={{
              background: "var(--rk-em-light)",
              border: "0.5px solid var(--rk-em-border)",
            }}
          >
            <div>
              <p
                className="text-sm font-medium"
                style={{ color: "var(--rk-em-dark)" }}
              >
                Mode otomatis
              </p>
              <p
                className="text-xs mt-0.5"
                style={{ color: "var(--rk-muted)" }}
              >
                {data.mode_auto ? "Mengikuti sensor" : "Manual"}
              </p>
            </div>
            <Toggle isOn={data.mode_auto} />
          </div>

          <div className="flex flex-col gap-2.5 flex-1">
            <SaklarRow
              icon={<Lightbulb size={16} />}
              label="Lampu utama"
              status={data.lampu_status ? "Nyala" : "Mati"}
              isOn={data.lampu_status}
              onToggle={toggleLampu}
              isAutoMode={data.mode_auto}
            />
            <SaklarRow
              icon={<Wind size={16} />}
              label="Kipas angin"
              status={data.kipas_status ? "Nyala" : "Mati"}
              isOn={data.kipas_status}
              onToggle={toggleKipas}
              isAutoMode={data.mode_auto}
            />
          </div>

          {data.mode_auto && (
            <p
              className="text-xs text-center italic"
              style={{ color: "#ef4444" }}
            >
              Matikan mode auto di Kontrol untuk menggunakan saklar ini.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

const CameraCard = () => {
  const [streamError, setStreamError] = useState(false);
  return (
    <div
      className="lg:col-span-3 rounded-xl overflow-hidden flex flex-col transition-colors duration-300"
      style={{
        background: "var(--rk-card)",
        border: "0.5px solid var(--rk-border)",
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 flex-shrink-0">
        <p className="text-sm font-medium" style={{ color: "var(--rk-text)" }}>
          Live stream — ESP32-CAM
        </p>
        <div
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
          style={{ background: "#fef2f2", border: "0.5px solid #fca5a5" }}
        >
          <div
            className={`w-1.5 h-1.5 rounded-full ${streamError ? "bg-red-400" : "bg-red-500 animate-pulse"}`}
          />
          <span className="text-[10px] font-medium text-red-800">
            {streamError ? "TERPUTUS" : "LIVE"}
          </span>
        </div>
      </div>
      <div
        className="flex-1 relative"
        style={{ background: "#0f172a", minHeight: "240px" }}
      >
        <img
          src="http://10.80.3.43:81/stream"
          alt="ESP32-CAM Stream"
          onError={() => setStreamError(true)}
          className="w-full h-full object-cover absolute inset-0"
          style={{ display: streamError ? "none" : "block" }}
        />
        {streamError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.05)" }}
            >
              <WifiOff size={22} style={{ color: "rgba(255,255,255,0.3)" }} />
            </div>
            <div>
              <p
                className="text-sm font-medium"
                style={{ color: "rgba(255,255,255,0.6)" }}
              >
                Stream Terputus
              </p>
              <p
                className="text-xs mt-1"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                Pastikan jaringan Wi-Fi lokal tersambung
              </p>
            </div>
            <button
              onClick={() => setStreamError(false)}
              className="text-xs px-3 py-1.5 rounded-lg transition-all"
              style={{
                background: "rgba(16,185,129,0.15)",
                color: "#10b981",
                border: "0.5px solid rgba(16,185,129,0.3)",
              }}
            >
              Coba lagi
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const SaklarRow = ({ icon, label, status, isOn, onToggle, isAutoMode }) => {
  const [loading, setLoading] = useState(false);
  const handleClick = () => {
    if (isAutoMode) {
      alert(
        "Matikan mode otomatis terlebih dahulu di menu Kontrol untuk menggunakan saklar ini.",
      );
      return;
    }
    if (loading) return;
    setLoading(true);
    onToggle();
    setTimeout(() => setLoading(false), 500);
  };

  return (
    <div
      className="flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300"
      style={{
        border: "0.5px solid var(--rk-border)",
        opacity: loading ? 0.6 : 1,
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300"
          style={{
            background: isOn ? "var(--rk-em-light)" : "var(--rk-icon-off)",
            color: isOn ? "var(--rk-em)" : "var(--rk-muted)",
          }}
        >
          {icon}
        </div>
        <div>
          <p className="text-sm" style={{ color: "var(--rk-text)" }}>
            {label}
          </p>
          <p
            className="text-xs transition-all"
            style={{
              color: loading
                ? "var(--rk-muted)"
                : isOn
                  ? "var(--rk-em)"
                  : "var(--rk-muted)",
            }}
          >
            {loading ? "Memproses..." : status}
          </p>
        </div>
      </div>
      <button
        onClick={handleClick}
        disabled={loading}
        className="w-10 h-5 rounded-full relative flex-shrink-0 transition-all duration-300 disabled:cursor-not-allowed"
        style={{
          background: isOn ? "var(--rk-em)" : "var(--rk-switch-off)",
          opacity: loading ? 0.5 : 1,
        }}
      >
        <div
          className="w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all duration-300"
          style={{ left: isOn ? "calc(100% - 18px)" : "2px" }}
        />
      </button>
    </div>
  );
};

const SensorCard = ({
  icon,
  iconBg,
  iconColor,
  label,
  value,
  unit,
  badge,
  badgeBg,
  badgeColor,
  barColor,
  barWidth,
}) => (
  <div
    className="rounded-xl p-5 flex flex-col gap-3 transition-colors duration-300"
    style={{
      background: "var(--rk-card)",
      border: "0.5px solid var(--rk-border)",
    }}
  >
    <div className="flex items-center justify-between">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center"
        style={{ background: iconBg, color: iconColor }}
      >
        {icon}
      </div>
      <div
        className="text-xs font-medium px-2.5 py-1 rounded-lg"
        style={{ background: badgeBg, color: badgeColor }}
      >
        {badge}
      </div>
    </div>
    <div>
      <div className="flex items-baseline gap-1">
        <span
          className="text-3xl font-medium"
          style={{ color: "var(--rk-text)" }}
        >
          {value}
        </span>
        {unit && (
          <span className="text-sm" style={{ color: "var(--rk-muted)" }}>
            {unit}
          </span>
        )}
      </div>
      <p className="text-xs mt-1" style={{ color: "var(--rk-muted)" }}>
        {label}
      </p>
    </div>
    <div
      className="h-1.5 rounded-full"
      style={{ background: "var(--rk-border)" }}
    >
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{ width: barWidth, background: barColor }}
      />
    </div>
  </div>
);

const PirCard = ({ statusPir }) => (
  <div
    className="rounded-xl p-5 flex flex-col gap-3"
    style={{ background: "var(--rk-dark)" }}
  >
    <div className="flex items-center justify-between">
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center"
        style={{ background: "rgba(16,185,129,0.15)" }}
      >
        {statusPir === "Ada Orang" ? (
          <Users size={20} style={{ color: "#10b981" }} />
        ) : (
          <UserX size={20} style={{ color: "rgba(255,255,255,0.35)" }} />
        )}
      </div>
      <div
        className="text-xs font-medium px-2.5 py-1 rounded-lg"
        style={{ background: "rgba(16,185,129,0.2)", color: "#6ee7b7" }}
      >
        {statusPir === "Ada Orang" ? "Terdeteksi" : "Kosong"}
      </div>
    </div>
    <div>
      <div className="text-2xl font-medium text-white">{statusPir}</div>
      <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
        Sensor PIR
      </p>
    </div>
    <div
      className="h-1.5 rounded-full"
      style={{ background: "rgba(255,255,255,0.08)" }}
    >
      <div
        className="h-full rounded-full transition-all duration-700"
        style={{
          width: statusPir === "Ada Orang" ? "100%" : "0%",
          background: "#10b981",
        }}
      />
    </div>
  </div>
);

const Toggle = ({ isOn }) => (
  <div
    className="w-10 h-5 rounded-full relative flex-shrink-0 transition-all duration-300"
    style={{ background: isOn ? "var(--rk-em)" : "var(--rk-switch-off)" }}
  >
    <div
      className="w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all duration-300"
      style={{ left: isOn ? "calc(100% - 18px)" : "2px" }}
    />
  </div>
);

export default Dashboard;
