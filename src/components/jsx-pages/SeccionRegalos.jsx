// SeccionRegalos.js
import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import InfoContext from "../context/InfoContext";
import DatosBancarios from "./DatosBancarios";

const SeccionRegalos = () => {
  const { informacion, animacionEntrada, duracionAnimacion1 } =
    useContext(InfoContext);

  const { seccionRegalos } = informacion;
  const [showPopup, setShowPopup] = useState(false);
  const navigate = useNavigate();

  const openPopup = () => {
    setShowPopup(true);
    // Cambiar la ruta al abrir el popup
    window.history.replaceState(null, "", "/datos-bancarios");
    /* null por que no se esta usando el estado */
  };

  const closePopup = () => {
    setShowPopup(false);
    // Cambiar la ruta al cerrar el popup
    window.history.replaceState(null, "", "/");
  };

  return (
    <>
      <div className="home-content">
        {/* Contenido del Home */}

        <div>
          <div
            className="contenedor-imagen"
            data-aos={animacionEntrada}
            data-aos-duration={duracionAnimacion1}
          >
            <img src={seccionRegalos.tituloImagen} alt="" />
          </div>

          <article className="regalos-contenido">
            <div
              className="regalos-textos"
              data-aos={animacionEntrada}
              data-aos-duration={duracionAnimacion1}
            >
              <p>{seccionRegalos.titulo}</p>
            </div>
            <div
              data-aos={animacionEntrada}
              data-aos-duration={duracionAnimacion1}
            >
              <button onClick={openPopup}>{seccionRegalos.boton}</button>
            </div>
          </article>
        </div>
      </div>

      {showPopup && (
        <div>
          <div>
            <DatosBancarios onClose={closePopup} />
          </div>
        </div>
      )}
    </>
  );
};

export default SeccionRegalos;
