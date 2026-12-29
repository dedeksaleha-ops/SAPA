
import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import authService from "../services/authService";

function ProtectedRoute({ children, allowedRole }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    authService
      .getCurrentUser()
      .then((result) => {
        if (active) setUser(result.user || null);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <div className="route-loading">Memeriksa sesi akun...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const role = user.role?.toLowerCase();
  const isAdmin = role === "admin" || role === "admin_ppid";
  const isMasyarakat = role === "masyarakat" || role === "user";

  if (allowedRole === "admin" && !isAdmin) {
    return <Navigate to="/dashboard-masyarakat" replace />;
  }

  if (allowedRole === "masyarakat" && !isMasyarakat) {
    return <Navigate to="/dashboard-admin" replace />;
  }

  return children;
}

export default ProtectedRoute;
