import { Nav, NavDropdown } from "react-bootstrap";
import { Link, useLocation, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { FaUserCircle, FaSignInAlt, FaSignOutAlt, FaTools, FaUser } from "react-icons/fa";
import { useAuth } from "../../context/AuthContext";

const StyledNav = styled(Nav)`
  gap: 0.25rem 1rem;

  .nav-link {
    color: ${({ theme }) => theme.colors.bg};
    font-weight: 500;
    border-bottom: 2px solid transparent;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
  }

  .nav-link:hover,
  .nav-link:focus,
  .nav-link.active,
  .show > .nav-link {
    color: ${({ theme }) => theme.colors.bg};
    border-color: ${({ theme }) => theme.colors.primary};
  }

  @media (max-width: 991px) {
    padding-top: 1rem;
  }
`;

const LINKS = [
  { to: "/", label: "Inicio" },
  { to: "/productos", label: "Productos" },
];

export const NavBar = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <StyledNav className="ms-auto me-lg-3">
      {LINKS.map((link) => (
        <Nav.Link
          key={link.to}
          as={Link}
          to={link.to}
          eventKey={link.to}
          active={pathname === link.to}
        >
          {link.label}
        </Nav.Link>
      ))}

      {user ? (
        <NavDropdown
          id="user-menu"
          align="end"
          title={
            <>
              <FaUserCircle aria-hidden="true" /> {user.displayName || "Mi cuenta"}
            </>
          }
        >
          <NavDropdown.Item as={Link} to={"/perfil"}>
            <FaUser aria-hidden="true" /> Perfil
          </NavDropdown.Item>
          <NavDropdown.Item as={Link} to={"/admin"}>
            <FaTools aria-hidden="true" /> Gestión de productos
          </NavDropdown.Item>
          <NavDropdown.Divider />
          <NavDropdown.Item onClick={handleLogout}>
            <FaSignOutAlt aria-hidden="true" /> Cerrar sesión
          </NavDropdown.Item>
        </NavDropdown>
      ) : (
        <Nav.Link as={Link} to={"/login"} eventKey="/login" active={pathname === "/login"}>
          <FaSignInAlt aria-hidden="true" /> Ingresar
        </Nav.Link>
      )}
    </StyledNav>
  );
};
