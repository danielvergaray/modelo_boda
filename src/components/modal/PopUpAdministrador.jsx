import React, { useState, useContext } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import InfoContext from "../context/InfoContext";

const PopUpAdministrador = ({ userSelected, show, setShow }) => {
  const { deleteUsersInfoAdministrador } = useContext(InfoContext);
  const handleClose = () => setShow(false);

  return (
    <>
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Gestion de invitados</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Estas seguro que deseas eliminar la informacion de{" "}
          {userSelected.nombre}?
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button
            onClick={() => deleteUsersInfoAdministrador(userSelected.id)}
            variant="primary"
          >
            Eliminar
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default PopUpAdministrador;
