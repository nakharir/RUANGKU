import React, { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
  const [user, setUser] = useState(undefined);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) =>
      setUser(currentUser),
    );
    return () => unsubscribe();
  }, []);

  if (user === undefined)
    return (
      <div
        className="min-h-screen flex items-center justify-center transition-colors duration-300"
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

  if (!user) return <Navigate to="/login" replace />;
  return children;
};

export default ProtectedRoute;
