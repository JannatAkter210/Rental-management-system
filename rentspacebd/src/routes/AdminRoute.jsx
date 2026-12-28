import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import Loader from "../components/ui/Loader";

const AdminRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return <Loader />;
  }

  let storedUser = null;
  try {
    storedUser = JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    storedUser = null;
  }

  const currentUser = user || storedUser;
  const role = currentUser?.role || currentUser?.user?.role;

  if (role === "admin") {
    return children;
  }

  return <Navigate to="/" replace />;
};

export default AdminRoute;
