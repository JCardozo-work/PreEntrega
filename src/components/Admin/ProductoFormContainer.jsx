import { useEffect, useState } from "react";
import { Alert } from "react-bootstrap";
import { Link, useNavigate, useParams } from "react-router-dom";
import styled from "styled-components";
import { FaArrowLeft } from "react-icons/fa";
import { createProducto, getProducto, updateProducto } from "../../services/productos";
import { ProductoForm } from "./ProductoForm";
import { Loader } from "../Loader/Loader";
import { Seo } from "../Seo/Seo";

const Card = styled.section`
  max-width: 820px;
  padding: clamp(1.25rem, 4vw, 2.5rem);
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius};
`;

//Contenedor: con id edita un producto existente, sin id crea uno nuevo
export const ProductoFormContainer = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(isEdit);
  const [loadError, setLoadError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState(null);

  useEffect(() => {
    if (!id) return;
    let ignore = false;

    getProducto(id)
      .then((data) => {
        if (!ignore) setProducto(data);
      })
      .catch((err) => {
        if (!ignore) setLoadError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  const handleSubmit = async (data) => {
    setSaving(true);
    setSaveError(null);
    try {
      if (isEdit) {
        await updateProducto(id, data);
      } else {
        await createProducto(data);
      }
      navigate("/admin", {
        state: { message: `"${data.name}" se ${isEdit ? "actualizó" : "creó"} correctamente.` },
      });
    } catch (err) {
      setSaveError(`No se pudo guardar: ${err.message}`);
      setSaving(false);
    }
  };

  const title = isEdit ? "Editar producto" : "Nuevo producto";

  return (
    <>
      <Seo title={title} />
      <Link to={"/admin"} className="d-inline-flex align-items-center gap-2 fw-semibold mb-4">
        <FaArrowLeft aria-hidden="true" /> Volver al panel
      </Link>

      <Card>
        <h1 className="mb-4">{title}</h1>

        {loading && <Loader text="Cargando producto..." />}
        {loadError && <Alert variant="danger">{loadError}</Alert>}
        {saveError && <Alert variant="danger">{saveError}</Alert>}

        {!loading && !loadError && (
          <ProductoForm
            initialValues={producto ?? undefined}
            submitText={isEdit ? "Guardar cambios" : "Crear producto"}
            saving={saving}
            onSubmit={handleSubmit}
          />
        )}
      </Card>
    </>
  );
};
