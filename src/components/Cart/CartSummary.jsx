import { Button } from "react-bootstrap";
import styled from "styled-components";
import { FaCheck, FaTrashAlt } from "react-icons/fa";
import { useCarrito } from "../../context/CarritoContext";
import { formatPrice } from "../../utils/categories";

const Box = styled.aside`
  position: sticky;
  top: 1.5rem;
  padding: 1.5rem;
  background: ${({ theme }) => theme.colors.surface};
  border: 2px solid ${({ theme }) => theme.colors.ink};
  border-radius: ${({ theme }) => theme.radius};

  .total {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 2rem;
    font-weight: 800;
  }
`;

export const CartSummary = ({ onCheckout, onClear }) => {
  const { getCartTotal, getTotalItems } = useCarrito();

  return (
    <Box>
      <p className="text-secondary mb-1">
        {getTotalItems()} {getTotalItems() === 1 ? "unidad" : "unidades"}
      </p>
      <p className="mb-1">Total a pagar</p>
      <p className="total">{formatPrice(getCartTotal())}</p>
      <div className="d-grid gap-2">
        <Button variant="success" size="lg" onClick={onCheckout}>
          <FaCheck aria-hidden="true" /> Finalizar compra
        </Button>
        <Button variant="outline-danger" onClick={onClear}>
          <FaTrashAlt aria-hidden="true" /> Vaciar carrito
        </Button>
      </div>
    </Box>
  );
};
