import { Button, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { FaCartPlus, FaCheck } from "react-icons/fa";
import { useCarrito } from "../../context/CarritoContext";
import { formatPrice, getCategoryLabel } from "../../utils/categories";

const Detail = styled.article`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }

  .info {
    padding: clamp(1.25rem, 4vw, 3rem);
  }

  .category {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.river};
  }

  h1 {
    font-size: clamp(1.7rem, 3.5vw, 2.4rem);
    margin: 0.4rem 0 1rem;
  }

  .description {
    color: ${({ theme }) => theme.colors.textSecondary};
    font-size: 1.05rem;
  }

  .price {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 2rem;
    font-weight: 800;
  }
`;

export const ItemDetail = ({ item }) => {
  const { addToCart, getQuantity } = useCarrito();
  const quantity = getQuantity(item.id);

  return (
    <Detail>
      <Row className="g-0">
        <Col md={6}>
          <img src={item.image} alt={item.name} />
        </Col>
        <Col md={6} className="d-flex align-items-center">
          <div className="info">
            <span className="category">{getCategoryLabel(item.category)}</span>
            <h1>{item.name}</h1>
            <p className="description">{item.description}</p>
            <p className="price">{formatPrice(item.price)}</p>

            <div className="d-flex flex-wrap align-items-center gap-3">
              <Button variant="primary" size="lg" onClick={() => addToCart(item)}>
                <FaCartPlus aria-hidden="true" /> Agregar al carrito
              </Button>
              {quantity > 0 && (
                <span className="in-cart-note text-secondary d-inline-flex align-items-center gap-2">
                  <FaCheck aria-hidden="true" /> Tenés {quantity} en el carrito ·{" "}
                  <Link to={"/carrito"} className="fw-semibold">
                    Ver carrito
                  </Link>
                </span>
              )}
            </div>
          </div>
        </Col>
      </Row>
    </Detail>
  );
};
