import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";

function PublicRoute() {

  const reduxToken = useSelector(
    (state) => state.auth.token
  );

  const token =
    reduxToken || localStorage.getItem("token");

  if (token) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default PublicRoute;