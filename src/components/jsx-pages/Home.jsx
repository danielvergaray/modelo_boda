import React, { useContext, useEffect, useState, useRef } from "react";
import { ReactTyped } from "react-typed";
import InfoContext from "../context/InfoContext";
import SobreLaBoda from "./SobreLaBoda";
import DressCode from "./DressCode";
import SeccionRegalos from "./SeccionRegalos";
import SeccionFormulario from "./SeccionFormulario";
import SeccionCarousel from "./SeccionCarousel";
import SeccionContador from "./SeccionContador";
import Aos from "aos";
import "aos/dist/aos.css";
import Footer from "../footer/Footer";

const Home = () => {
  const { informacion } = useContext(InfoContext);
  const { seccionHome } = informacion;

  useEffect(() => {
    Aos.init();
  }, [{ duration: 100 }]);

  return (
    <>
      <section
        className="hero-desktop"
        data-aos-easing="linear"
        data-aos="fade-in"
        data-aos-duration="2000"
      >
        <div
          className="hero-titulo"
          data-aos-easing="linear"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="1000"
        >
          <img
            className="titulo-imagen"
            src={seccionHome.tituloImagenPortada}
            alt="nombre-evento"
          />
        </div>
        <div
          className="hero-fecha"
          data-aos-easing="linear"
          data-aos="fade-in"
          data-aos-duration="2000"
          data-aos-delay="1500"
        >
          <div>
            <ReactTyped
              strings={[`${seccionHome.fecha}`]}
              startWhenVisible
              typeSpeed={300}
            />
          </div>
        </div>
      </section>

      <section
        className="mobile-home-hero"
        data-aos-easing="linear"
        data-aos="fade-in"
        data-aos-duration="2000"
      >
        <div
          className="hero-titulo"
          data-aos-easing="linear"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="1000"
        >
          <div>
            <img
              className="titulo-imagen"
              src={seccionHome.tituloImagenPortada}
              alt=""
            />
          </div>
        </div>
        <div
          className="hero-fecha"
          data-aos-easing="linear"
          data-aos="fade-in"
          data-aos-duration="2000"
          data-aos-delay="1500"
        >
          <div>
            <ReactTyped
              strings={[`${seccionHome.fecha}`]}
              startWhenVisible
              typeSpeed={300}
            />
          </div>
        </div>
      </section>

      <section className="seccion-contador">
        <SeccionContador />
      </section>

      <section className="seccion-infoEvento">
        <SobreLaBoda />
      </section>

      <section className="seccion-dressCode">
        <DressCode />
      </section>

      <section className="seccion-carousel">
        <SeccionCarousel />
      </section>

      <section className="seccion-regalos">
        <SeccionRegalos />
      </section>

      <section className="seccion-formulario">
        <SeccionFormulario />
      </section>

      <section className="seccion-footer">
        <Footer />
      </section>
    </>
  );
};

export default Home;
