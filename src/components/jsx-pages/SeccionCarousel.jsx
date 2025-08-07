import React, { useContext } from "react";
import InfoContext from "../context/InfoContext";

const SeccionCarousel = () => {
  const { informacion, animacionEntrada, duracionAnimacion1 } =
    useContext(InfoContext);

  const { seccionCarousel } = informacion;
  return (
    <>
      <>
        <div
          className="contenedor-imagen"
          data-aos={animacionEntrada}
          data-aos-duration={duracionAnimacion1}
        >
          <img src={seccionCarousel.tituloImagen} alt="" />
        </div>
        <div
          className="contador-titulo"
          data-aos={animacionEntrada}
          data-aos-duration={duracionAnimacion1}
        >
          <p>{seccionCarousel.titulo} </p>
        </div>

        <div className="slider">
          <div className="slider-track">
            {seccionCarousel.carouselImagenes.map((imagen, index) => (
              <div className="slide" key={index}>
                <img src={imagen.imagenCarousel} alt="" />
              </div>
            ))}
            {/* {info.carouselImagenes.map((imagen, index) => (
                <div className="slide" key={index}>
                  <img src={imagen.imagenCarousel} alt="" />
                </div>
              ))} */}
          </div>
        </div>
      </>
    </>
  );
};

export default SeccionCarousel;
