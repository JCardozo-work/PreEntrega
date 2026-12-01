import { Button, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { FaArrowRight } from "react-icons/fa";
import { ItemListContainer } from "../ItemListContainer/ItemListContainer";
import { Seo } from "../Seo/Seo";
import { CATEGORIES } from "../../utils/categories";

const Welcome = styled.section`
  padding: 1rem 0 2.5rem;
  margin-bottom: 2.5rem;
  border-bottom: 2px solid ${({ theme }) => theme.colors.ink};

  h1 {
    font-size: clamp(2.2rem, 6vw, 3.6rem);
  }

  .lead {
    max-width: 34rem;
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const CategoryLink = styled(Link)`
  display: block;
  padding: 1rem 1.2rem;
  border: 2px solid ${({ theme }) => theme.colors.ink};
  border-radius: ${({ theme }) => theme.radius};
  font-family: ${({ theme }) => theme.fonts.display};
  font-weight: 800;
  font-size: 1.15rem;
  color: ${({ theme }) => theme.colors.ink};
  transition: background 0.2s, color 0.2s;

  &:hover {
    background: ${({ theme }) => theme.colors.ink};
    color: ${({ theme }) => theme.colors.bg};
  }
`;

export const Home = () => {
  return (
    <>
      <Seo />
      <Welcome>
        <p className="eyebrow">Río, laguna y mar</p>
        <h1>Que no se te escape.</h1>
        <p className="lead">
          Bienvenido a El Pique: cañas, reels, señuelos y todo lo que entra en la
          caja de pesca.
        </p>
        <Button as={Link} to={"/productos"} variant="primary" size="lg" className="mt-2">
          Ver catálogo <FaArrowRight aria-hidden="true" />
        </Button>
      </Welcome>

      <h2 className="mb-3">Categorías</h2>
      <Row xs={2} md={4} className="g-3 mb-5">
        {CATEGORIES.map((category) => (
          <Col key={category.slug}>
            <CategoryLink to={`/productos/${category.slug}`}>{category.label}</CategoryLink>
          </Col>
        ))}
      </Row>

      <div className="d-flex justify-content-between align-items-baseline mb-3">
        <h2 className="mb-0">Destacados</h2>
        <Link to={"/productos"} className="fw-semibold">
          Ver todos
        </Link>
      </div>
      <ItemListContainer featured />
    </>
  );
};
