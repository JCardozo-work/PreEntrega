import { Button, Modal, Spinner } from "react-bootstrap";
import { FaExclamationTriangle, FaTrashAlt } from "react-icons/fa";

//Modal de confirmación reutilizable antes de una acción destructiva
export const ConfirmModal = ({ show, title, message, confirmText = "Eliminar", loading, onConfirm, onCancel }) => {
  return (
    <Modal show={show} onHide={onCancel} centered>
      <Modal.Header closeButton>
        <Modal.Title className="d-flex align-items-center gap-2">
          <FaExclamationTriangle className="text-danger" aria-hidden="true" /> {title}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>{message}</Modal.Body>
      <Modal.Footer>
        <Button variant="outline-secondary" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button variant="danger" onClick={onConfirm} disabled={loading}>
          {loading ? <Spinner size="sm" /> : <FaTrashAlt aria-hidden="true" />} {confirmText}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};
