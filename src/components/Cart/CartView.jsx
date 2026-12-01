import { useState } from "react";
import { Alert, Button, Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaFish } from "react-icons/fa";
import { useCarrito } from "../../context/CarritoContext";
import { CartList } from "./CartList";
import { CartSummary } from "./CartSummary";
import { Seo } from "../Seo/Seo";

export const CartView = () => {
  const { cart, clearCart } = useCarrito();
  const [purchased, setPurchased] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setPurchased(true);
  };

  return (
    <section>
      <Seo title="Tu carrito" description="Revisá los productos de tu carrito en El Pique." />
      <h1 className="mb-4">Tu carrito</h1>

      {purchased && (
        <Alert variant="success" dismissible onClose={() => setPurchased(false)}>
          ¡Gracias por tu compra! Te vamos a contactar para coordinar la entrega.
        </Alert>
      )}

      {cart.length ? (
        <Row className="g-4">
          <Col lg={8}>
            <CartList />
          </Col>
          <Col lg={4}>
            <CartSummary onCheckout={handleCheckout} onClear={clearCart} />
          </Col>
        </Row>
      ) : (
        <div className="text-center py-5">
          <FaFish size={48} className="text-secondary mb-3" aria-hidden="true" />
          <p className="fs-5 text-secondary">Todavía no pescaste nada.</p>
          <Button as={Link} to={"/productos"} variant="primary">
            Ver productos
          </Button>
        </div>
      )}
    </section>
  );
};
