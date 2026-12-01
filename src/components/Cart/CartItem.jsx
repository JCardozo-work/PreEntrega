import { Button, ButtonGroup } from "react-bootstrap";
import styled from "styled-components";
import { FaMinus, FaPlus, FaTrashAlt } from "react-icons/fa";
import { useCarrito } from "../../context/CarritoContext";
import { formatPrice } from "../../utils/categories";

const Row = styled.article`
  display: flex;
  gap: 1rem;
  padding: 0.8rem;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};

  img {
    width: 120px;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 10px;
    flex-shrink: 0;
  }

  h3 {
    font-size: 1.1rem;
    margin: 0 0 0.25rem;
  }

  .subtotal {
    font-family: ${({ theme }) => theme.fonts.display};
    font-weight: 800;
    font-size: 1.2rem;
  }

  @media (max-width: 575px) {
    img {
      width: 84px;
    }
  }
`;

export const CartItem = ({ item }) => {
  const { addToCart, decreaseQuantity, removeFromCart } = useCarrito();

  return (
    <Row>
      <img src={item.image} alt={item.name} />
      <div className="flex-grow-1">
        <h3>{item.name}</h3>
        <p className="text-secondary small mb-2">{formatPrice(item.price)} c/u</p>

        <div className="d-flex flex-wrap align-items-center gap-3">
          <ButtonGroup size="sm" aria-label={`Cantidad de ${item.name}`}>
            <Button
              variant="outline-secondary"
              onClick={() => decreaseQuantity(item.id)}
              aria-label="Restar uno"
            >
              <FaMinus aria-hidden="true" />
            </Button>
            <span className="px-3 d-flex align-items-center border-top border-bottom">
              {item.quantity}
            </span>
            <Button
              variant="outline-secondary"
              onClick={() => addToCart(item)}
              aria-label="Sumar uno"
            >
              <FaPlus aria-hidden="true" />
            </Button>
          </ButtonGroup>

          <span className="subtotal ms-auto">{formatPrice(item.price * item.quantity)}</span>

          <Button
            variant="outline-danger"
            size="sm"
            onClick={() => removeFromCart(item.id)}
            aria-label={`Eliminar ${item.name}`}
          >
            <FaTrashAlt aria-hidden="true" />
          </Button>
        </div>
      </div>
    </Row>
  );
};
