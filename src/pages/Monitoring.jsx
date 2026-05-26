import React from "react";
import {
  Thermometer,
  Droplets,
  Sun,
  Moon,
  Users,
  UserX,
  Activity,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const Monitoring = ({ data, history }) => {
  const statusCahaya = data.ldr > 1800 ? "Gelap" : "Terang";
  const statusPir = data.pir === 1 ? "Ada Orang" : "Tidak Ada Orang";

  return (
    <div className="flex flex-col gap-4 animate-in fade-in duration-500">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <SensorCard
          icon={<Thermometer size={20} />}
          iconBg="#fff7ed"
          iconColor="#ea580c"
          label="Suhu ruangan"
          value={data.suhu}
          unit="°C"
          badge="Live"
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

      <div
        className="rounded-xl p-5 flex flex-col gap-4 transition-colors duration-300"
        style={{
          background: "var(--rk-card)",
          border: "0.5px solid var(--rk-border)",
        }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p
              className="text-sm font-medium"
              style={{ color: "var(--rk-text)" }}
            >
              Grafik tren suhu
            </p>
            <p className="text-xs mt-0.5" style={{ color: "var(--rk-muted)" }}>
              10 data terakhir dari ESP32
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ background: "var(--rk-em)" }}
              />
              <span className="text-xs" style={{ color: "var(--rk-muted)" }}>
                Suhu (°C)
              </span>
            </div>
            {history.length > 0 && (
              <div
                className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium"
                style={{
                  background: "var(--rk-em-light)",
                  color: "var(--rk-em-dark)",
                }}
              >
                <Activity size={11} /> Live
              </div>
            )}
          </div>
        </div>

        <div style={{ height: "260px" }}>
          {history.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center gap-3">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center"
                style={{ background: "var(--rk-em-light)" }}
              >
                <Activity size={22} style={{ color: "var(--rk-em)" }} />
              </div>
              <div className="text-center">
                <p
                  className="text-sm font-medium"
                  style={{ color: "var(--rk-text)" }}
                >
                  Menunggu data sensor...
                </p>
                <p
                  className="text-xs mt-1"
                  style={{ color: "var(--rk-muted)" }}
                >
                  Data akan muncul saat ESP32 mengirim pembacaan
                </p>
              </div>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={history}
                margin={{ top: 10, right: 10, left: -25, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="suhuGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="var(--rk-border)"
                  vertical={false}
                />
                <XAxis
                  dataKey="time"
                  tick={{ fontSize: 10, fill: "var(--rk-muted)" }}
                  tickLine={false}
                  axisLine={false}
                  padding={{ left: 10, right: 10 }}
                />
                <YAxis
                  domain={[15, 35]}
                  tick={{ fontSize: 10, fill: "var(--rk-muted)" }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `${v.toFixed(0)}°`}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--rk-card)",
                    border: "0.5px solid var(--rk-border)",
                    borderRadius: "10px",
                    fontSize: "12px",
                    color: "var(--rk-text)",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  }}
                  formatter={(v) => [`${v}°C`, "Suhu"]}
                  labelFormatter={(l) => `Waktu: ${l}`}
                  cursor={{
                    stroke: "var(--rk-em)",
                    strokeWidth: 1,
                    strokeDasharray: "4 4",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="val"
                  stroke="var(--rk-em)"
                  strokeWidth={2.5}
                  fill="url(#suhuGradient)"
                  dot={{ r: 3, fill: "#10b981", strokeWidth: 0 }}
                  activeDot={{
                    r: 5,
                    fill: "#10b981",
                    strokeWidth: 2,
                    stroke: "white",
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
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

export default Monitoring;
