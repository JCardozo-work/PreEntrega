import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { Alert, Button, Col, Nav, Row } from "react-bootstrap";
import { FaRedo } from "react-icons/fa";
import { ItemList } from "../ItemList/ItemList";
import { SearchBar } from "../SearchBar/SearchBar";
import { Paginador } from "../Paginador/Paginador";
import { Loader } from "../Loader/Loader";
import { Seo } from "../Seo/Seo";
import { getProductos } from "../../services/productos";
import { CATEGORIES, getCategoryLabel } from "../../utils/categories";

const PAGE_SIZE = 8;

//Contenedor: pide los productos y resuelve filtro, búsqueda y paginación
export const ItemListContainer = ({ featured = false }) => {
  const { category } = useParams();
  //La búsqueda y la página viven en la URL (?q=...&page=...)
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") ?? "";
  const page = Number(searchParams.get("page")) || 1;

  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reload, setReload] = useState(0);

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
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [reload]);

  const retry = () => {
    setLoading(true);
    setReload((value) => value + 1);
  };

  //Al escribir, se actualiza la URL y se vuelve a la página 1
  const handleSearch = (value) => {
    setSearchParams(value ? { q: value } : {}, { replace: true });
  };

  const handlePageChange = (newPage) => {
    setSearchParams(search ? { q: search, page: newPage } : { page: newPage });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loading) return <Loader />;

  if (error) {
    return (
      <Alert variant="danger" className="d-flex flex-wrap align-items-center gap-3">
        <span className="me-auto">No pudimos cargar los productos: {error}</span>
        <Button variant="outline-danger" size="sm" onClick={retry}>
          <FaRedo aria-hidden="true" /> Reintentar
        </Button>
      </Alert>
    );
  }

  //En el inicio se muestran solo algunos productos
  if (featured) {
    return <ItemList products={products.slice(0, 4)} />;
  }

  //Los filtros se calculan en cada render: no hace falta otro estado
  const term = search.trim().toLowerCase();
  const filtered = products
    .filter((product) => !category || product.category === category)
    .filter(
      (product) =>
        !term ||
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term),
    );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const title = category ? getCategoryLabel(category) : "Todos los productos";

  return (
    <section>
      <Seo
        title={title}
        description={`${title} en El Pique: equipos de pesca para río, laguna y mar.`}
      />

      <p className="eyebrow">{category ? "Categoría" : "Catálogo"}</p>
      <h1 className="mb-4">{title}</h1>

      <Row className="g-3 align-items-center mb-4">
        <Col lg={7}>
          <Nav variant="pills" className="gap-2 category-pills">
            <Nav.Link as={Link} to={"/productos"} active={!category}>
              Todo
            </Nav.Link>
            {CATEGORIES.map((item) => (
              <Nav.Link
                key={item.slug}
                as={Link}
                to={`/productos/${item.slug}`}
                active={category === item.slug}
              >
                {item.label}
              </Nav.Link>
            ))}
          </Nav>
        </Col>
        <Col lg={5}>
          <SearchBar value={search} onChange={handleSearch} />
        </Col>
      </Row>

      <p className="text-secondary small">
        {filtered.length} {filtered.length === 1 ? "producto" : "productos"}
        {term && ` para "${search.trim()}"`}
      </p>

      <ItemList products={visible} />

      <Paginador
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </section>
  );
};
