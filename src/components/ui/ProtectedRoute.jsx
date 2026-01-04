import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // ⏳ Jab tak Supabase session check ho raha hai
  if (loading) {
    return <p className="p-6">Checking session...</p>;
  }

  // ❌ User login nahi hai
  if (!user) {
    return <Navigate to="/login" />;
  }

  // ✅ User login hai
  return children;
}
