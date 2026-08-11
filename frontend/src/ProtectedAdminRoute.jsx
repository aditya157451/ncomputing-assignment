import { Navigate, useLocation } from "react-router-dom";

function ProtectedAdminRoute({ children }) {
  const token = localStorage.getItem("admin_token");
  const location = useLocation();

  if (!token) {
    return (
      <Navigate
        to="/admin/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  return children;
}

export default ProtectedAdminRoute;