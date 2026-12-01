import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Item } from "../Item/Item";

export const ItemList = ({ products }) => {
  if (!products.length) {
    return <p className="text-center text-secondary py-5">No encontramos productos.</p>;
  }

  return (
    <Row xs={1} sm={2} lg={3} xl={4} className="g-4">
      {products.map((product) => (
        <Col key={product.id}>
          <Link to={`/producto/${product.id}`} className="d-block h-100">
            <Item {...product} />
          </Link>
        </Col>
      ))}
    </Row>
  );
};
