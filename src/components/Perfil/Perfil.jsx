import { Button, Col, Row } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { FaShoppingCart, FaSignOutAlt, FaTools } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";
import { useCarrito } from "../../context/CarritoContext";
import { Seo } from "../Seo/Seo";

const Card = styled.section`
  padding: clamp(1.5rem, 4vw, 2.5rem);
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};

  .avatar {
    width: 72px;
    height: 72px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.primary};
    color: #fff;
    font-size: 1.8rem;
    font-weight: 700;
  }

  dt {
    font-size: 0.8rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const formatDate = (value) =>
  value ? new Date(value).toLocaleDateString("es-AR", { dateStyle: "long" }) : "-";

export const Perfil = () => {
  const { user, logout } = useAuth();
  const { getTotalItems } = useCarrito();
  const navigate = useNavigate();
  const name = user.displayName || "Pescador";

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <Card>
      <Seo title="Mi perfil" />
      <div className="d-flex align-items-center gap-3 mb-4">
        <span className="avatar" aria-hidden="true">
          {name[0].toUpperCase()}
        </span>
        <div>
          <p className="eyebrow mb-1">Mi perfil</p>
          <h1 className="mb-0">{name}</h1>
        </div>
      </div>

      <Row as="dl" className="g-3 mb-4">
        <Col sm={6}>
          <dt>Email</dt>
          <dd className="mb-0">{user.email}</dd>
        </Col>
        <Col sm={6}>
          <dt>Cuenta creada</dt>
          <dd className="mb-0">{formatDate(user.metadata?.creationTime)}</dd>
        </Col>
        <Col sm={6}>
          <dt>Productos en el carrito</dt>
          <dd className="mb-0">{getTotalItems()}</dd>
        </Col>
      </Row>

      <div className="d-flex flex-wrap gap-2">
        <Button as={Link} to={"/admin"} variant="success">
          <FaTools aria-hidden="true" /> Gestión de productos
        </Button>
        <Button as={Link} to={"/carrito"} variant="outline-secondary">
          <FaShoppingCart aria-hidden="true" /> Ver carrito
        </Button>
        <Button variant="outline-danger" onClick={handleLogout}>
          <FaSignOutAlt aria-hidden="true" /> Cerrar sesión
        </Button>
      </div>
    </Card>
  );
};
