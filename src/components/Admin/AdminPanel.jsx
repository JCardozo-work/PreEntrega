import { useEffect, useState } from "react";
import { Alert, Button, Table } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";
import styled from "styled-components";
import { FaDatabase, FaEdit, FaPlus, FaRedo, FaTrashAlt } from "react-icons/fa";
import { deleteProducto, getProductos, seedProductos } from "../../services/productos";
import { formatPrice, getCategoryLabel } from "../../utils/categories";
import { ConfirmModal } from "./ConfirmModal";
import { Loader } from "../Loader/Loader";
import { Seo } from "../Seo/Seo";

const Panel = styled.section`
  .table {
    --bs-table-bg: ${({ theme }) => theme.colors.surface};
    vertical-align: middle;
  }

  .thumb {
    width: 64px;
    aspect-ratio: 4 / 3;
    object-fit: cover;
    border-radius: 8px;
  }
`;

export const AdminPanel = () => {
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reload, setReload] = useState(0);
  //Mensaje de éxito que llega desde el formulario al guardar
  const [message, setMessage] = useState(location.state?.message ?? null);

  //Producto elegido para eliminar (abre el modal)
  const [toDelete, setToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    let ignore = false;

    getProductos()
      .then((data) => {
        if (!ignore) {
          setProducts(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (!ignore) setError(`No pudimos cargar los productos: ${err.message}`);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [reload]);

  const refresh = () => {
    setLoading(true);
    setReload((value) => value + 1);
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteProducto(toDelete.id);
      setProducts((prev) => prev.filter((product) => product.id !== toDelete.id));
      setMessage(`"${toDelete.name}" se eliminó correctamente.`);
      setError(null);
    } catch (err) {
      setError(`No se pudo eliminar el producto: ${err.message}`);
    } finally {
      setDeleting(false);
      setToDelete(null);
    }
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const total = await seedProductos();
      setMessage(`Se cargaron ${total} productos.`);
      refresh();
    } catch (err) {
      setError(`No se pudo cargar el catálogo: ${err.message}`);
    } finally {
      setSeeding(false);
    }
  };

  return (
    <Panel>
      <Seo title="Gestión de productos" />
      <div className="d-flex flex-wrap justify-content-between align-items-end gap-3 mb-4">
        <div>
          <p className="eyebrow">Panel de gestión</p>
          <h1 className="mb-0">Productos</h1>
        </div>
        <Button as={Link} to={"/admin/nuevo"} variant="primary">
          <FaPlus aria-hidden="true" /> Nuevo producto
        </Button>
      </div>

      {message && (
        <Alert variant="success" dismissible onClose={() => setMessage(null)}>
          {message}
        </Alert>
      )}

      {error && (
        <Alert variant="danger" className="d-flex flex-wrap align-items-center gap-3">
          <span className="me-auto">{error}</span>
          <Button variant="outline-danger" size="sm" onClick={refresh}>
            <FaRedo aria-hidden="true" /> Reintentar
          </Button>
        </Alert>
      )}

      {loading ? (
        <Loader text="Cargando productos..." />
      ) : !products.length && !error ? (
        <div className="text-center py-5">
          <p className="fs-5 text-secondary">Todavía no hay productos en la base de datos.</p>
          <Button variant="success" onClick={handleSeed} disabled={seeding}>
            <FaDatabase aria-hidden="true" />
            {seeding ? "Cargando..." : "Cargar catálogo inicial"}
          </Button>
        </div>
      ) : (
        <Table responsive hover className="border">
          <thead>
            <tr>
              <th scope="col">Producto</th>
              <th scope="col" className="d-none d-md-table-cell">Categoría</th>
              <th scope="col" className="text-end">Precio</th>
              <th scope="col" className="text-end">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    <img className="thumb d-none d-sm-block" src={product.image} alt="" />
                    <Link to={`/producto/${product.id}`} className="fw-semibold">
                      {product.name}
                    </Link>
                  </div>
                </td>
                <td className="d-none d-md-table-cell">{getCategoryLabel(product.category)}</td>
                <td className="text-end text-nowrap">{formatPrice(product.price)}</td>
                <td className="text-end text-nowrap">
                  <Button
                    as={Link}
                    to={`/admin/editar/${product.id}`}
                    variant="outline-secondary"
                    size="sm"
                    className="me-2"
                    aria-label={`Editar ${product.name}`}
                  >
                    <FaEdit aria-hidden="true" />
                  </Button>
                  <Button
                    variant="outline-danger"
                    size="sm"
                    onClick={() => setToDelete(product)}
                    aria-label={`Eliminar ${product.name}`}
                  >
                    <FaTrashAlt aria-hidden="true" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <ConfirmModal
        show={!!toDelete}
        title="Eliminar producto"
        message={
          <>
            ¿Seguro que querés eliminar <strong>{toDelete?.name}</strong>? Esta acción no se
            puede deshacer.
          </>
        }
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setToDelete(null)}
      />
    </Panel>
  );
};
