import { Link } from "react-router-dom";
import styled from "styled-components";
import { FaShoppingCart } from "react-icons/fa";
import { useCarrito } from "../../context/CarritoContext";

const Widget = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.9rem;
  border: 2px solid ${({ theme }) => theme.colors.bg};
  border-radius: 999px;
  color: ${({ theme }) => theme.colors.bg};
  transition: background 0.2s, color 0.2s;

  @media (hover: hover) {
    &:hover {
      background: ${({ theme }) => theme.colors.bg};
      color: ${({ theme }) => theme.colors.ink};
    }
  }
`;

const Count = styled.span`
  min-width: 22px;
  height: 22px;
  padding: 0 6px;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.primary};
  color: #fff;
  font-size: 0.75rem;
  font-weight: 600;
`;

export const CartWidget = () => {
  const { getTotalItems } = useCarrito();
  const totalItems = getTotalItems();

  return (
    <Widget to={"/carrito"} aria-label={`Carrito: ${totalItems} productos`}>
      <FaShoppingCart aria-hidden="true" />
      <Count className="cart-count">{totalItems}</Count>
    </Widget>
  );
};
