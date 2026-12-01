import { Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Seo } from "../Seo/Seo";

export const NotFound = () => {
  return (
    <section className="text-center py-5">
      <Seo title="Página no encontrada" />
      <h1>Acá no pica nada</h1>
      <p className="text-secondary">La página que buscás no existe o se la llevó la corriente.</p>
      <Button as={Link} to={"/"} variant="primary">
        Volver a la tienda
      </Button>
    </section>
  );
};
