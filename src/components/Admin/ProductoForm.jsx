import { useState } from "react";
import { Button, Col, Form, Row, Spinner } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaSave } from "react-icons/fa";
import { CATEGORIES } from "../../utils/categories";

const EMPTY = { name: "", description: "", price: "", category: "", image: "" };

//Reglas de validación del producto
const validateProducto = ({ name, description, price, category, image }) => {
  const errors = {};
  if (!name.trim()) errors.name = "El nombre es obligatorio.";
  else if (name.trim().length < 3) errors.name = "Mínimo 3 caracteres.";
  if (description.trim().length < 10) errors.description = "La descripción debe tener al menos 10 caracteres.";
  if (!(Number(price) > 0)) errors.price = "El precio debe ser mayor a 0.";
  if (!category) errors.category = "Elegí una categoría.";
  if (!image.trim()) errors.image = "La imagen es obligatoria.";
  else if (!/^(https?:\/\/|\/)/.test(image.trim())) errors.image = "Usá una URL (https://...) o una ruta que empiece con /.";
  return errors;
};

//Formulario controlado: sirve para crear y para editar
export const ProductoForm = ({ initialValues = EMPTY, submitText, saving, onSubmit }) => {
  const [form, setForm] = useState({ ...EMPTY, ...initialValues });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
    //Si el campo tenía error, se limpia al corregirlo
    if (errors[name]) setErrors({ ...errors, [name]: undefined });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validation = validateProducto(form);
    setErrors(validation);
    if (Object.keys(validation).length) return;

    onSubmit({
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      category: form.category,
      image: form.image.trim(),
    });
  };

  return (
    <Form onSubmit={handleSubmit} noValidate>
      <Row className="g-3">
        <Col md={8}>
          <Form.Group controlId="producto-name">
            <Form.Label>Nombre *</Form.Label>
            <Form.Control name="name" value={form.name} onChange={handleChange} isInvalid={!!errors.name} />
            <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={4}>
          <Form.Group controlId="producto-price">
            <Form.Label>Precio *</Form.Label>
            <Form.Control
              type="number"
              name="price"
              min="0"
              step="100"
              value={form.price}
              onChange={handleChange}
              isInvalid={!!errors.price}
            />
            <Form.Control.Feedback type="invalid">{errors.price}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="producto-category">
            <Form.Label>Categoría *</Form.Label>
            <Form.Select name="category" value={form.category} onChange={handleChange} isInvalid={!!errors.category}>
              <option value="">Elegí una categoría</option>
              {CATEGORIES.map((category) => (
                <option key={category.slug} value={category.slug}>
                  {category.label}
                </option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errors.category}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col md={6}>
          <Form.Group controlId="producto-image">
            <Form.Label>Imagen (URL) *</Form.Label>
            <Form.Control
              name="image"
              placeholder="https://... o /img/pesca/..."
              value={form.image}
              onChange={handleChange}
              isInvalid={!!errors.image}
            />
            <Form.Control.Feedback type="invalid">{errors.image}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        <Col xs={12}>
          <Form.Group controlId="producto-description">
            <Form.Label>Descripción *</Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              name="description"
              value={form.description}
              onChange={handleChange}
              isInvalid={!!errors.description}
            />
            <Form.Control.Feedback type="invalid">{errors.description}</Form.Control.Feedback>
          </Form.Group>
        </Col>
        {form.image && !errors.image && (
          <Col xs={12}>
            <p className="small text-secondary mb-1">Vista previa</p>
            <img src={form.image} alt="" style={{ maxWidth: 220, borderRadius: 10 }} />
          </Col>
        )}
      </Row>

      <div className="d-flex gap-2 mt-4">
        <Button type="submit" variant="primary" disabled={saving}>
          {saving ? <Spinner size="sm" /> : <FaSave aria-hidden="true" />} {submitText}
        </Button>
        <Button as={Link} to={"/admin"} variant="outline-secondary">
          Cancelar
        </Button>
      </div>
    </Form>
  );
};
