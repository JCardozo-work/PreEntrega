import { useCarrito } from "../../context/CarritoContext";
import { CartItem } from "./CartItem";

export const CartList = () => {
  const { cart } = useCarrito();

  return (
    <div className="d-grid gap-3">
      {cart.map((element) => (
        <CartItem item={element} key={element.id} />
      ))}
    </div>
  );
};
