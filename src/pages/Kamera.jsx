import React, { useState } from "react";
import { WifiOff } from "lucide-react";

const CAMERA_URL = "http://10.80.3.43:81/stream";

const Kamera = () => {
  const [streamError, setStreamError] = useState(false);

  return (
    <div className="space-y-4 animate-in fade-in duration-500">
      <div
        className="rounded-xl overflow-hidden transition-colors duration-300"
        style={{
          background: "var(--rk-card)",
          border: "0.5px solid var(--rk-border)",
        }}
      >
        <div
          className="flex items-center justify-between px-4 py-3"
          style={{ background: "var(--rk-dark)" }}
        >
          <div>
            <p className="text-sm font-medium text-white">Live stream</p>
            <p
              className="text-[10px] mt-0.5"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              ESP32-CAM — stream langsung
            </p>
          </div>
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
            style={{
              background: "rgba(239,68,68,0.2)",
              border: "0.5px solid rgba(239,68,68,0.3)",
            }}
          >
            <div
              className={`w-1.5 h-1.5 rounded-full ${streamError ? "bg-red-400" : "bg-red-500 animate-pulse"}`}
            />
            <span className="text-[10px] font-medium text-red-400">
              {streamError ? "TERPUTUS" : "LIVE"}
            </span>
          </div>
        </div>

        <div
          className="aspect-video relative"
          style={{ background: "#0f172a" }}
        >
          <img
            src={CAMERA_URL}
            alt="ESP32-CAM Stream"
            onError={() => setStreamError(true)}
            className="w-full h-full object-cover"
            style={{ display: streamError ? "none" : "block" }}
          />
          {streamError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center px-6">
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
    </div>
  );
};

export default Kamera;
