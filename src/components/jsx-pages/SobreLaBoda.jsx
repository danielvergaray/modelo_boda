import React, { useContext } from "react";
import { Link } from "react-router-dom";
import InfoContext from "../context/InfoContext";
import Carousel from "react-bootstrap/Carousel";

const SobreLaBoda = () => {
  const { informacion, animacionEntrada, duracionAnimacion1 } =
    useContext(InfoContext);

  const { seccionSobreBoda } = informacion;
  return (
    <>
      <section className="infoEvento-carruselVersion">
        <div
          className="contenedor-imagen"
          data-aos={animacionEntrada}
          data-aos-duration={duracionAnimacion1}
        >
          <img src={seccionSobreBoda.tituloImagen} alt="" />
        </div>

        <Carousel interval={null} data-bs-theme="dark">
          <Carousel.Item>
            <div
              className="sobreBoda-subtitulo"
              data-aos={animacionEntrada}
              data-aos-duration={duracionAnimacion1}
            >
              <h3>{seccionSobreBoda.subtitulo}</h3>
            </div>

            <div className="sobreBoda-fecha-hora">
              <div className="sobreBoda-fecha">
                <p>{seccionSobreBoda.dia}</p>
                <p>{seccionSobreBoda.mes}</p>
              </div>
              <div className="sobreBoda-span">
                <span></span>
              </div>
              <div className="sobreBoda-hora">
                <p>{seccionSobreBoda.hora}</p>
                <p>{seccionSobreBoda.rango}</p>
              </div>
            </div>
          </Carousel.Item>

          <Carousel.Item>
            <div className="sobreBoda-subtitulo">
              <h3>{seccionSobreBoda.subtitulo2}</h3>
            </div>
            <div className="sobreBoda-lugar-ubicacion">
              <h2>{seccionSobreBoda.direccion}</h2>
              <h2>{seccionSobreBoda.distrito}</h2>
            </div>
            <div
              className="sobreBoda-btn"
              data-aos={animacionEntrada}
              data-aos-duration={duracionAnimacion1}
            >
              <button>
                <Link target="_blank" to={seccionSobreBoda.linkMaps}>
                  {seccionSobreBoda.boton}
                </Link>
              </button>
            </div>
          </Carousel.Item>
        </Carousel>
      </section>

      <section className="seccion-infoEvento-mobile">
        <>
          <div
            className="contenedor-imagen"
            data-aos={animacionEntrada}
            data-aos-duration={duracionAnimacion1}
          >
            <img src={seccionSobreBoda.tituloImagen} alt="" />
          </div>

          <div
            className="sobreBoda-subtitulo"
            data-aos={animacionEntrada}
            data-aos-duration={duracionAnimacion1}
          >
            <h3>{seccionSobreBoda.subtitulo}</h3>
          </div>
          <div className="sobreBoda-fecha-hora-container">
            <div
              className="sobreBoda-fecha-hora"
              data-aos={animacionEntrada}
              data-aos-duration={duracionAnimacion1}
            >
              <div className="sobreBoda-fecha">
                <p>{seccionSobreBoda.dia}</p>
                <p>{seccionSobreBoda.mes}</p>
              </div>
              <div className="sobreBoda-span">
                <span></span>
              </div>
              <div className="sobreBoda-hora">
                <p>{seccionSobreBoda.hora}</p>
                <p>{seccionSobreBoda.rango}</p>
              </div>
            </div>

            <div className="sobreBoda-lugar">
              <h3
                data-aos={animacionEntrada}
                data-aos-duration={duracionAnimacion1}
              >
                {seccionSobreBoda.subtitulo2}
              </h3>

              <div
                className="sobreBoda-lugar-ubicacion"
                data-aos={animacionEntrada}
                data-aos-duration={duracionAnimacion1}
              >
                <h2>{seccionSobreBoda.direccion}</h2>
                <h2>{seccionSobreBoda.distrito}</h2>
              </div>
              <div
                data-aos={animacionEntrada}
                data-aos-duration={duracionAnimacion1}
              >
                <button>
                  <Link target="_blank" to={seccionSobreBoda.linkMaps}>
                    {seccionSobreBoda.boton}
                  </Link>
                </button>
              </div>
            </div>
          </div>
        </>
      </section>
    </>
  );
};

export default SobreLaBoda;
