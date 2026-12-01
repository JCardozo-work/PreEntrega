import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Alert } from "react-bootstrap";
import { FaArrowLeft } from "react-icons/fa";
import { ItemDetail } from "../ItemDetail/ItemDetail";
import { Loader } from "../Loader/Loader";
import { Seo } from "../Seo/Seo";
import { getProducto } from "../../services/productos";

export const ItemDetailContainer = () => {
  const { id } = useParams();
  const [itemDetail, setItemDetail] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    //Si cambia el id se vuelve a pedir; "ignore" descarta respuestas viejas
    let ignore = false;

    getProducto(id)
      .then((item) => {
        if (ignore) return;
        setItemDetail(item);
        setError(null);
      })
      .catch((err) => {
        if (ignore) return;
        setItemDetail(null);
        setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <Loader />;

  if (error || !itemDetail) {
    return (
      <>
        <Seo title="Producto no encontrado" />
        <Alert variant="danger">{error ?? "Producto no encontrado"}</Alert>
        <Link to={"/productos"} className="fw-semibold">
          <FaArrowLeft aria-hidden="true" /> Volver al catálogo
        </Link>
      </>
    );
  }

  return (
    <section>
      <Seo title={itemDetail.name} description={itemDetail.description} />
      <Link to={"/productos"} className="d-inline-flex align-items-center gap-2 fw-semibold mb-4">
        <FaArrowLeft aria-hidden="true" /> Volver al catálogo
      </Link>
      <ItemDetail item={itemDetail} />
    </section>
  );
};
