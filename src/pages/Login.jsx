import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { Zap } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setError("");
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch {
      setError("Email atau password salah!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4 transition-colors duration-300"
      style={{ background: "var(--rk-bg)" }}
    >
      <div
        className="w-full max-w-sm rounded-2xl overflow-hidden transition-colors duration-300"
        style={{
          border: "0.5px solid var(--rk-border)",
          background: "var(--rk-card)",
        }}
      >
        <div
          className="flex flex-col items-center justify-center py-10 gap-3"
          style={{ background: "var(--rk-dark)" }}
        >
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center"
            style={{ background: "var(--rk-em)" }}
          >
            <Zap size={28} className="text-white" />
          </div>
          <div>
            <div className="text-white text-lg font-medium text-center">
              RuangKu
            </div>
            <div
              className="text-center text-xs mt-0.5"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Smart Classroom System
            </div>
          </div>
        </div>

        <div className="p-6 flex flex-col gap-4">
          <div>
            <p
              className="text-xs font-medium mb-1.5"
              style={{ color: "var(--rk-text)" }}
            >
              Email
            </p>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@ruangku.id"
              className="w-full px-3 py-2.5 rounded-xl text-sm outline-none transition-all"
              style={{
                background: "var(--rk-input)",
                border: "0.5px solid var(--rk-border)",
                color: "var(--rk-text)",
              }}
              onFocus={(e) => (e.target.style.borderColor = "var(--rk-em)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--rk-border)")}
            />
          </div>
          <div>
            <p
              className="text-xs font-medium mb-1.5"
              style={{ color: "var(--rk-text)" }}
            >
              Password
            </p>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2.5 rounded-xl text-sm outline-none transition-all"
              style={{
                background: "var(--rk-input)",
                border: "0.5px solid var(--rk-border)",
                color: "var(--rk-text)",
              }}
              onFocus={(e) => (e.target.style.borderColor = "var(--rk-em)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--rk-border)")}
            />
          </div>

          {error && (
            <p className="text-xs text-center" style={{ color: "#ef4444" }}>
              {error}
            </p>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full py-2.5 rounded-xl text-sm font-medium text-white transition-all disabled:opacity-50"
            style={{ background: "var(--rk-em)" }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#059669")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "var(--rk-em)")
            }
          >
            {loading ? "Memuat..." : "Masuk"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login;
