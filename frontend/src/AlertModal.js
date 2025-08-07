import React from 'react';
import { Modal, Button } from 'react-bootstrap'; // Import Modal and Button components from react-bootstrap, which is needed to create Bootstrap's modal and button components

// AlertModal Component: Displays a modal popup with a customizable message and close button, which is used to display messages to the user
function AlertModal({ show, handleClose, message }) {
  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Notice</Modal.Title>
      </Modal.Header>
      <Modal.Body>{message}</Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={handleClose}>
          OK
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default AlertModal; // Export the AlertModal component, so it can be imported and used in other components
