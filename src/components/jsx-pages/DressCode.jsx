import React, { useContext } from "react";
import { Link } from "react-router-dom";
import InfoContext from "../context/InfoContext";

const DressCode = () => {
  const { informacion, animacionEntrada, duracionAnimacion1 } =
    useContext(InfoContext);
  const { seccionDressCode } = informacion;

  return (
    <>
      <div
        className="contenedor-imagen"
        data-aos={animacionEntrada}
        data-aos-duration={duracionAnimacion1}
      >
        <img src={seccionDressCode.tituloImagen} alt="" />
      </div>

      <article className="dessCode-info">
        <div
          className="dressCode-textos"
          data-aos={animacionEntrada}
          data-aos-duration={duracionAnimacion1}
        >
          <p>{seccionDressCode.titulo}</p>
          <h3>{seccionDressCode.subtitulo}</h3>
          <h3>{seccionDressCode.subtitulo2}</h3>
        </div>
        <div>
          <button>
            <Link
              target="_blank"
              to="https://www.pinterest.com/pcardenas91/boda-danipao-dresscode/?invite_code=ffa5a24cc2f748dcb1c487777adc890c&sender=392728167413991478"
            >
              {seccionDressCode.boton}
            </Link>
          </button>
        </div>
      </article>
    </>
  );
};

export default DressCode;
