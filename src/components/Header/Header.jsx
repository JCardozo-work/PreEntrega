import { Container, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";
import styled from "styled-components";
import logo from "../../assets/logo.svg";
import { NavBar } from "../NavBar/NavBar";
import { CartWidget } from "../CartWidget/CartWidget";

const StyledNavbar = styled(Navbar)`
  background: ${({ theme }) => theme.colors.ink};
  padding: 0.8rem 0;
`;

const Brand = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: ${({ theme }) => theme.colors.bg};

  &:hover {
    color: ${({ theme }) => theme.colors.bg};
  }

  img {
    width: 44px;
    height: 44px;
  }

  strong {
    display: block;
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 1.5rem;
    line-height: 1;
  }

  small {
    font-size: 0.68rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    opacity: 0.7;
  }
`;

export const Header = () => {
  return (
    <header>
      <StyledNavbar expand="lg" variant="dark" collapseOnSelect>
        <Container>
          <Brand to={"/"}>
            <img src={logo} alt="" />
            <span>
              <strong>El Pique</strong>
              <small>Artículos de pesca</small>
            </span>
          </Brand>

          <div className="d-flex align-items-center gap-2 order-lg-last">
            <CartWidget />
            <Navbar.Toggle aria-controls="main-nav" />
          </div>

          <Navbar.Collapse id="main-nav">
            <NavBar />
          </Navbar.Collapse>
        </Container>
      </StyledNavbar>
    </header>
  );
};
