import { createContext, useContext, useState } from "react";

/* -------------------------------------------------------------------------- */
/*                              CREAMOS CONTEXTO                              */
/* -------------------------------------------------------------------------- */
const CarritoContext = createContext();

/* -------------------------------------------------------------------------- */
/*                                 CUSTOM HOOK                                */
/* -------------------------------------------------------------------------- */
// eslint-disable-next-line react-refresh/only-export-components
export const useCarrito = () => {
  const context = useContext(CarritoContext);
  if (!context) {
    throw new Error("useCarrito debe usarse dentro de un CarritoProvider");
  }
  return context;
};

/* -------------------------------------------------------------------------- */
/*                                  PROVEEDOR                                 */
/* -------------------------------------------------------------------------- */
export const CarritoProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  //Si el producto ya está, suma la cantidad; si no, lo agrega
  const addToCart = (item, quantity = 1) => {
    setCart((prev) => {
      const inCart = prev.some((element) => element.id === item.id);
      if (inCart) {
        return prev.map((element) =>
          element.id === item.id
            ? { ...element, quantity: element.quantity + quantity }
            : element,
        );
      }
      return [...prev, { ...item, quantity }];
    });
  };

  //Resta una unidad; si llega a cero, lo saca del carrito
  const decreaseQuantity = (id) => {
    setCart((prev) =>
      prev
        .map((element) =>
          element.id === id ? { ...element, quantity: element.quantity - 1 } : element,
        )
        .filter((element) => element.quantity > 0),
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((element) => element.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const getQuantity = (id) =>
    cart.find((element) => element.id === id)?.quantity ?? 0;

  //Cantidad total de unidades (lo muestra el CartWidget)
  const getTotalItems = () =>
    cart.reduce((acc, element) => acc + element.quantity, 0);

  const getCartTotal = () =>
    cart.reduce((acc, element) => acc + element.price * element.quantity, 0);

  const values = {
    cart,
    addToCart,
    decreaseQuantity,
    removeFromCart,
    clearCart,
    getQuantity,
    getTotalItems,
    getCartTotal,
  };

  return <CarritoContext.Provider value={values}>{children}</CarritoContext.Provider>;
};
