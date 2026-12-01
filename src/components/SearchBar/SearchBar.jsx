import { Form, InputGroup } from "react-bootstrap";
import { FaSearch, FaTimes } from "react-icons/fa";

//Componente presentacional: recibe el texto y avisa cada cambio
export const SearchBar = ({ value, onChange }) => {
  return (
    <InputGroup>
      <InputGroup.Text>
        <FaSearch aria-hidden="true" />
      </InputGroup.Text>
      <Form.Control
        type="search"
        placeholder="Buscar productos..."
        aria-label="Buscar productos"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button
          type="button"
          className="btn btn-outline-secondary rounded-end"
          onClick={() => onChange("")}
          aria-label="Limpiar búsqueda"
        >
          <FaTimes aria-hidden="true" />
        </button>
      )}
    </InputGroup>
  );
};
