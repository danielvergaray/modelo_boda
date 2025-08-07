import React, { useState, useContext } from "react";
import { Modal } from "react-bootstrap";
import { CopyToClipboard } from "react-copy-to-clipboard";
import tituloDatos from "../../assets/imagenes/titulos/DATOSTITULO.png";
import InfoContext from "../context/InfoContext";

const DatosBancarios = ({ onClose }) => {
  const { informacion } = useContext(InfoContext);
  const { seccionDatosBancarios } = informacion;
  const [copied, setCopied] = useState({});

  const handleCopyText = (text) => {
    // Cambiar el estado para mostrar el mensaje de copiado junto al texto copiado
    setCopied((prevCopied) => ({ ...prevCopied, [text]: true }));

    // Reiniciar el estado después de un tiempo para ocultar el mensaje
    setTimeout(() => {
      setCopied((prevCopied) => ({ ...prevCopied, [text]: false }));
    }, 2000); // Cambia el tiempo según tus preferencias
  };

  return (
    <Modal show={true} onHide={onClose} style={{ top: "15vh" }}>
      <Modal.Header style={{ backgroundColor: "#dc7648" }} closeButton>
        <Modal.Title
          style={{ display: "flex", justifyContent: "left", padding: "0" }}
        >
          <img style={{ width: "45%" }} src={tituloDatos} alt="" />
        </Modal.Title>
      </Modal.Header>
      <Modal.Body
        style={{
          backgroundColor: "white",
          display: "flex",
          flexDirection: "column",
          padding: "35px 25px",
          textAlign: "left",
        }}
      >
        <div className="datos-bancarios-data">
          <p className="tipo-pago">
            {seccionDatosBancarios.tituloPagosMoviles}
          </p>
          <CopyToClipboard
            text={seccionDatosBancarios.numeroPagoMovil}
            onCopy={() => handleCopyText(seccionDatosBancarios.numeroPagoMovil)}
          >
            <div className="copied-overlay">
              <p>{seccionDatosBancarios.numeroPagoMovil}</p>
              {copied[seccionDatosBancarios.numeroPagoMovil] && (
                <span className="copied-message">¡Copiado!</span>
              )}
            </div>
          </CopyToClipboard>
        </div>

        <div style={{ paddingTop: "40px" }} className="datos-bancarios-data">
          <p className="tipo-pago">
            {seccionDatosBancarios.tituloTransferencia}
          </p>
          <p style={{ fontSize: "0.8rem" }}>
            {seccionDatosBancarios.nombreBanco01}
          </p>
          <CopyToClipboard
            text={seccionDatosBancarios.numeroCuentaBanco01}
            onCopy={() =>
              handleCopyText(seccionDatosBancarios.numeroCuentaBanco01)
            }
          >
            <div className="copied-overlay">
              <p>{seccionDatosBancarios.numeroCuentaBanco01}</p>
              {copied[seccionDatosBancarios.numeroCuentaBanco01] && (
                <span className="copied-message">¡Copiado!</span>
              )}
            </div>
          </CopyToClipboard>
        </div>
        <div style={{ paddingTop: "15px" }} className="datos-bancarios-data">
          <p style={{ fontSize: "0.8rem" }}>
            {seccionDatosBancarios.nombreBanco02}
          </p>
          <CopyToClipboard
            text={seccionDatosBancarios.numeroCuentaBanco02}
            onCopy={() =>
              handleCopyText(seccionDatosBancarios.numeroCuentaBanco02)
            }
          >
            <div className="copied-overlay">
              <p>{seccionDatosBancarios.numeroCuentaBanco02}</p>
              {copied[seccionDatosBancarios.numeroCuentaBanco02] && (
                <span className="copied-message">¡Copiado!</span>
              )}
            </div>
          </CopyToClipboard>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default DatosBancarios;
