import { useState } from "react";
import { Alert, Button, Form, Spinner } from "react-bootstrap";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { FaSignInAlt } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import { getAuthErrorMessage } from "../../utils/authErrors";
import { AuthCard } from "./AuthCard";
import { Seo } from "../Seo/Seo";

export const Login = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  //Si vino desde una ruta protegida, vuelve ahí después de ingresar
  const from = location.state?.from ?? "/admin";

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);

  if (user) return <Navigate to={from} replace />;

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.email || !form.password) {
      setError("Completá el email y la contraseña.");
      return;
    }

    setSending(true);
    setError(null);
    try {
      await login(form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(getAuthErrorMessage(err));
      setSending(false);
    }
  };

  return (
    <AuthCard>
      <Seo title="Ingresar" description="Ingresá a tu cuenta de El Pique." />
      <h1>Ingresar</h1>
      <p className="text-secondary">Accedé a tu perfil y a la gestión de productos.</p>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit} noValidate>
        <Form.Group className="mb-3" controlId="login-email">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            name="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
          />
        </Form.Group>
        <Form.Group className="mb-4" controlId="login-password">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password"
            name="password"
            autoComplete="current-password"
            value={form.password}
            onChange={handleChange}
          />
        </Form.Group>
        <Button type="submit" variant="primary" className="w-100" disabled={sending}>
          {sending ? <Spinner size="sm" /> : <FaSignInAlt aria-hidden="true" />} Ingresar
        </Button>
      </Form>

      <p className="mt-4 mb-0 text-center">
        ¿No tenés cuenta?{" "}
        <Link to={"/registro"} state={location.state} className="fw-semibold">
          Registrate
        </Link>
      </p>
    </AuthCard>
  );
};
