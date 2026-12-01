import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import { Home } from "./components/Home/Home";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer";
import { CartView } from "./components/Cart/CartView";
import { ProtectedRoute } from "./components/Auth/ProtectedRoute";
import { NotFound } from "./components/NotFound/NotFound";

//Las vistas de cuenta y gestión se cargan recién cuando se visitan
const Login = lazy(() => import("./components/Auth/Login").then((m) => ({ default: m.Login })));
const Registro = lazy(() => import("./components/Auth/Registro").then((m) => ({ default: m.Registro })));
const Perfil = lazy(() => import("./components/Perfil/Perfil").then((m) => ({ default: m.Perfil })));
const AdminPanel = lazy(() =>
  import("./components/Admin/AdminPanel").then((m) => ({ default: m.AdminPanel })),
);
const ProductoFormContainer = lazy(() =>
  import("./components/Admin/ProductoFormContainer").then((m) => ({
    default: m.ProductoFormContainer,
  })),
);

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Rutas públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<ItemListContainer />} />
        <Route path="/productos/:category" element={<ItemListContainer />} />
        <Route path="/producto/:id" element={<ItemDetailContainer />} />
        <Route path="/product/:id" element={<ItemDetailContainer />} />
        <Route path="/carrito" element={<CartView />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        {/* Rutas privadas: solo con sesión iniciada */}
        <Route element={<ProtectedRoute />}>
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/admin" element={<AdminPanel />} />
          <Route path="/admin/nuevo" element={<ProductoFormContainer />} />
          <Route path="/admin/editar/:id" element={<ProductoFormContainer />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
