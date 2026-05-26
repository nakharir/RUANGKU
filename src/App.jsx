import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { database, auth } from "./firebase";
import { ref, onValue, set } from "firebase/database";
import { onAuthStateChanged, signOut } from "firebase/auth";

import Sidebar from "./components/Sidebar.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Monitoring from "./pages/Monitoring.jsx";
import Kamera from "./pages/Kamera.jsx";
import Kontrol from "./pages/Kontrol.jsx";
import Login from "./pages/Login.jsx";
import Topbar from "./components/Topbar.jsx";

function App() {
  const [data, setData] = useState({
    suhu: 0,
    kelembapan: 0,
    ldr: 0,
    pir: 0,
    lampu_status: false,
    kipas_status: false,
    mode_auto: true,
  });
  const [history, setHistory] = useState([]);
  const [espOnline, setEspOnline] = useState(false);
  const [user, setUser] = useState(undefined);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => setUser(u));
    return () => unsub();
  }, []);

  // Menarik Data dari Firebase Realtime Database
  useEffect(() => {
    let timeout;
    const dbRef = ref(database, "iot_kelas");
    const unsub = onValue(dbRef, (snapshot) => {
      const val = snapshot.val();
      if (val) {
        setData((prev) => ({ ...prev, ...val }));

        // --- BAGIAN PENYIMPANAN GRAFIK YANG DIPERBARUI ---
        if (val.suhu !== undefined) {
          setHistory((prev) => {
            // Ambil data terakhir yang tersimpan di array history
            const dataTerakhir = prev[prev.length - 1];

            // Jika ada data terakhir, DAN suhunya MASIH SAMA dengan yang baru masuk,
            // abaikan (jangan tambah titik baru di grafik)
            if (dataTerakhir && dataTerakhir.val === val.suhu) {
              return prev;
            }

            // Jika suhunya BERUBAH (atau ini data pertama kali), baru simpan ke grafik!
            // Kita juga memformat waktunya agar lebih rapi (Jam:Menit:Detik)
            const waktuSekarang = new Date().toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            });

            return [...prev, { time: waktuSekarang, val: val.suhu }].slice(-10); // Tetap simpan maksimal 10 riwayat perubahan terakhir
          });
        }
        // -------------------------------------------------

        setEspOnline(true);
        clearTimeout(timeout);
        timeout = setTimeout(() => setEspOnline(false), 6000);
      }
    });
    return () => {
      unsub();
      clearTimeout(timeout);
    };
  }, []);

  const toggleLampu = () =>
    set(ref(database, "iot_kelas/lampu_status"), !data.lampu_status);
  const toggleKipas = () =>
    set(ref(database, "iot_kelas/kipas_status"), !data.kipas_status);
  const toggleMode = () =>
    set(ref(database, "iot_kelas/mode_auto"), !data.mode_auto);
  const handleLogout = () => signOut(auth);

  if (user === undefined)
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ background: "var(--rk-bg)" }}
      >
        <div className="text-center space-y-3">
          <div
            className="w-10 h-10 border-4 rounded-full animate-spin mx-auto"
            style={{
              borderColor: "var(--rk-em)",
              borderTopColor: "transparent",
            }}
          />
          <p className="text-sm" style={{ color: "var(--rk-muted)" }}>
            Memuat...
          </p>
        </div>
      </div>
    );

  return (
    <Router>
      <div
        className="flex min-h-screen"
        style={{ background: "var(--rk-bg)", fontFamily: "var(--font-sans)" }}
      >
        {user && <Sidebar onLogout={handleLogout} />}
        <div className="flex flex-col flex-1 overflow-hidden">
          {user && (
            <Topbar
              espOnline={espOnline}
              darkMode={darkMode}
              onToggleDark={() => setDarkMode((d) => !d)}
            />
          )}
          <main className="flex-1 p-4 md:p-6 overflow-y-auto pb-24 md:pb-6">
            <Routes>
              <Route
                path="/login"
                element={user ? <Navigate to="/" replace /> : <Login />}
              />
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Dashboard
                      data={data}
                      toggleLampu={toggleLampu}
                      toggleKipas={toggleKipas}
                      espOnline={espOnline}
                    />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/monitoring"
                element={
                  <ProtectedRoute>
                    <Monitoring data={data} history={history} />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/kamera"
                element={
                  <ProtectedRoute>
                    <Kamera />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/kontrol"
                element={
                  <ProtectedRoute>
                    <Kontrol
                      data={data}
                      toggleLampu={toggleLampu}
                      toggleKipas={toggleKipas}
                      toggleMode={toggleMode}
                    />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
