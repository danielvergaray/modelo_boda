import React, { useContext } from "react";
import InfoContext from "../context/InfoContext";
import { ReactTyped } from "react-typed";
import CuentaRegresiva from "../contador/CuentaRegresiva";

const SeccionContador = () => {
  const { informacion, animacionEntrada, duracionAnimacion1 } =
    useContext(InfoContext);

  const { seccionContador } = informacion;
  return (
    <>
      <div className="contenedor-imagen">
        <img src={seccionContador.tituloImagen} alt="" />
      </div>
      <div className="contador-titulo">
        <h1>
          <ReactTyped strings={[seccionContador.titulo]} typeSpeed={150} loop />
        </h1>
      </div>
      <div className="contador-subtitulo">
        <h2 data-aos={animacionEntrada} data-aos-duration={duracionAnimacion1}>
          {seccionContador.subtitulo}
        </h2>
      </div>

      <div className="home-cuentaRegresiva">
        <CuentaRegresiva />
      </div>
    </>
  );
};

export default SeccionContador;
