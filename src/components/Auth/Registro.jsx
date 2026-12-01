import { useState } from "react";
import { Alert, Button, Form, Spinner } from "react-bootstrap";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { FaUserPlus } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import { getAuthErrorMessage } from "../../utils/authErrors";
import { AuthCard } from "./AuthCard";
import { Seo } from "../Seo/Seo";

const validate = ({ name, email, password, confirm }) => {
  const errors = {};
  if (!name.trim()) errors.name = "El nombre es obligatorio.";
  if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = "Ingresá un email válido.";
  if (password.length < 6) errors.password = "Mínimo 6 caracteres.";
  if (confirm !== password) errors.confirm = "Las contraseñas no coinciden.";
  return errors;
};

export const Registro = () => {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from ?? "/perfil";

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);

  if (user && !sending) return <Navigate to={from} replace />;

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validate(form);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    setSending(true);
    setError(null);
    try {
      await register(form.name.trim(), form.email, form.password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(getAuthErrorMessage(err));
      setSending(false);
    }
  };

  return (
    <AuthCard>
      <Seo title="Crear cuenta" description="Registrate en El Pique." />
      <h1>Crear cuenta</h1>
      <p className="text-secondary">Registrate para gestionar tu perfil y el catálogo.</p>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form onSubmit={handleSubmit} noValidate>
        <Form.Group className="mb-3" controlId="registro-name">
          <Form.Label>Nombre</Form.Label>
          <Form.Control
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            isInvalid={!!errors.name}
          />
          <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
        </Form.Group>
        <Form.Group className="mb-3" controlId="registro-email">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            name="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            isInvalid={!!errors.email}
          />
          <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
        </Form.Group>
        <Form.Group className="mb-3" controlId="registro-password">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password"
            name="password"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            isInvalid={!!errors.password}
          />
          <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
        </Form.Group>
        <Form.Group className="mb-4" controlId="registro-confirm">
          <Form.Label>Repetir contraseña</Form.Label>
          <Form.Control
            type="password"
            name="confirm"
            autoComplete="new-password"
            value={form.confirm}
            onChange={handleChange}
            isInvalid={!!errors.confirm}
          />
          <Form.Control.Feedback type="invalid">{errors.confirm}</Form.Control.Feedback>
        </Form.Group>
        <Button type="submit" variant="primary" className="w-100" disabled={sending}>
          {sending ? <Spinner size="sm" /> : <FaUserPlus aria-hidden="true" />} Crear cuenta
        </Button>
      </Form>

      <p className="mt-4 mb-0 text-center">
        ¿Ya tenés cuenta?{" "}
        <Link to={"/login"} state={location.state} className="fw-semibold">
          Ingresá
        </Link>
      </p>
    </AuthCard>
  );
};
