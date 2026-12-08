import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getToken, clearToken } from "../utils/auth";
import { getMe } from "../services/auth.api";

export default function ProtectedRoute({ children }) {
  const token = getToken();
  const [isValid, setIsValid] = useState(() => (token ? null : false));

  useEffect(() => {
    if (!token) {
      return;
    }

    let cancelled = false;
    // Verify token is valid with backend
    getMe()
      .then(() => {
        if (!cancelled) setIsValid(true);
      })
      .catch(() => {
        clearToken();
        if (!cancelled) setIsValid(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token]);

  if (!token || isValid === false) {
    return <Navigate to="/login" replace />;
  }

  if (isValid === null) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  return children;
}
