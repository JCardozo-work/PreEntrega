import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Loader } from "../Loader/Loader";

//Envuelve las rutas privadas: sin sesión, manda al login y recuerda a dónde iba
export const ProtectedRoute = () => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <Loader text="Verificando sesión..." />;

  if (!user) {
    return <Navigate to={"/login"} replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
};
