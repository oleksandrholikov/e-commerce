import { Navigate, Outlet } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "@hooks/useContext";
import SkeletonProfile from "../Elements/SkeletonProfile.jsx";

const ProtectedRoute = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading) {
    return (
      <div>
        <SkeletonProfile />
      </div>
    );
  }

  if (!user?.username) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
