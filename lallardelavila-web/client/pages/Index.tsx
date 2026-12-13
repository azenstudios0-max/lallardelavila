import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Hand } from "lucide-react";
import Header from "@/components/Header";

export default function Index() {
  const [headerVisible, setHeaderVisible] = useState(true);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [prevGalleryIndex, setPrevGalleryIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  const baseImages = [
    {
      src: "https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2F2dff026074b84fd79b4e4617970f069a?format=webp&width=800&height=1200",
      alt: "Dish 1",
    },
    {
      src: "https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2F62ef8f5697a6479b8c0df58f90c7c223?format=webp&width=800&height=1200",
      alt: "Dish 2",
    },
    {
      src: "https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2F745ef80281f24fc884847d5048646fab?format=webp&width=800&height=1200",
      alt: "Dish 3",
    },
    {
      src: "https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2Fd027a74101364ebebd0321511cdcc348?format=webp&width=800&height=1200",
      alt: "Dish 4",
    },
    {
      src: "https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2F8154ceedfed44e6f9d06e7590df7ad3e?format=webp&width=800&height=1200",
      alt: "Dish 5",
    },
    {
      src: "https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2F12fb2958158f47c58bb679e2aee96cf6?format=webp&width=800&height=1200",
      alt: "Dish 6",
    },
    {
      src: "https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2F18a0512ec8d64f7398895d9ce6115c0e?format=webp&width=800&height=1200",
      alt: "Dish 7",
    },
    {
      src: "https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2Fe2ce40f818644a7198e05d53da0d9393?format=webp&width=800&height=1200",
      alt: "Dish 8",
    },
    {
      src: "https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2F460019e59b164f118006f9af39108aba?format=webp&width=800&height=1200",
      alt: "Dish 9",
    },
  ];

  const allImages = baseImages;

  const getCurrentImages = () => {
    const startIndex = galleryIndex % allImages.length;
    return [
      allImages[startIndex],
      allImages[(startIndex + 1) % allImages.length],
      allImages[(startIndex + 2) % allImages.length],
    ];
  };

  const currentImages = getCurrentImages();

  const handlePrev = () => {
    setPrevGalleryIndex(galleryIndex);
    setGalleryIndex((prev) => (prev === 0 ? allImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setPrevGalleryIndex(galleryIndex);
    setGalleryIndex((prev) => (prev + 1) % allImages.length);
  };

  useEffect(() => {
    const handleScroll = () => {
      // Header is visible only at the very top of the page
      const isAtTop = window.scrollY < 100;
      setHeaderVisible(isAtTop);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrevGalleryIndex(galleryIndex);
      setGalleryIndex((prev) => (prev + 1) % allImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [galleryIndex]);

  const sections = [
    { id: "history", title: "Historia" },
    { id: "menu", title: "Carta" },
    { id: "tradition", title: "Tradición" },
    { id: "contact", title: "Contacto" },
  ];

  return (
    <div className="bg-white text-gray-900">
      <Header isVisible={headerVisible} />

      {/* Hero Section with Background Image */}
      <section
        id="hero"
        className="h-screen w-full"
        style={{
          backgroundImage: `url('https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2Fd280f2df600846fcbe292f7d02194100?format=webp&width=3840&height=2160')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      {/* Historia Section with Images and Text */}
      <section
        id="history"
        className="h-auto min-h-[85vh] w-full flex items-center justify-center px-4 sm:px-8 md:px-12 py-12 relative"
        style={{
          backgroundColor: "#faf8f3",
          backgroundImage: isDesktop ? `linear-gradient(rgba(250, 248, 243, 0.85), rgba(250, 248, 243, 0.85)), url('https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2Fc81093ff6d6745c59ce3bde63151f15e?format=webp&width=1200&height=1600')` : "none",
          backgroundSize: "auto 200%",
          backgroundPosition: "right -400px center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start w-full max-w-6xl relative z-10">
          <div className="flex flex-col gap-6 sm:gap-8 w-full md:w-80 lg:w-96">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2F6ed2f9a3b02749b292acac9087f5f928"
              alt="Restaurant exterior 1"
              className="w-full max-w-xs sm:max-w-sm md:max-w-none aspect-square object-cover shadow-lg"
            />
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2F5c3b0c5462f84109a68638db6aee7657"
              alt="Restaurant exterior 2"
              className="w-full max-w-xs sm:max-w-sm md:max-w-none aspect-video object-cover shadow-lg"
            />
          </div>
          <div className="w-full md:w-72 lg:w-80">
            <h2 className="mb-4 sm:mb-6 md:mb-8">
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium text-amber-950">LA LLAR</div>
              <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium text-amber-950">DE LA VILA</div>
            </h2>
            <div className="border-b-2 border-amber-950 mb-4 sm:mb-6 md:mb-8 w-24 md:w-32 lg:w-40"></div>
            <div className="text-amber-950 text-xs sm:text-sm md:text-base leading-relaxed font-semibold md:font-normal">
              <p className="mb-6 md:mb-10">
                Fundado en 1989 en el corazón de Vilafranca del Penedès, este restaurante nació con un enfoque artesanal dedicado al perfeccionamiento de la masa de pizza. Tras años de crecimiento y superación de retos, el equipo decidió profesionalizarse aún más sumergiéndose en la cultura y gastronomía de Italia.
              </p>
              <p>
                Esta evolución culminó en una importante reforma en 2016, transformando el local en un espacio que combina su experiencia acumulada con una identidad italiana más auténtica. Hoy en día, el restaurante se define por su pasión por el aprendizaje continuo y su compromiso con la calidad hacia sus clientes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section (Carta/Menu) */}
      <section
        id="menu"
        className="h-auto min-h-screen w-full flex flex-col items-center justify-center gap-6 md:gap-8 px-4 sm:px-6 md:px-12 py-12"
        style={{ backgroundColor: "#B7A89A" }}
      >
        {/* Mobile layout: single image with arrows on sides */}
        <div className="flex md:hidden items-center justify-center gap-4 w-full">
          <button
            onClick={handlePrev}
            className="flex items-center justify-center p-1 sm:p-2 rounded-full bg-white/20 hover:bg-white/40 transition-colors border-2 border-white flex-shrink-0"
          >
            <ChevronLeft className="w-5 sm:w-6 h-5 sm:h-6 text-white" />
          </button>

          <div className="flex gap-3 justify-center w-full">
            {currentImages.slice(0, 1).map((image, idx) => {
              const isNew = prevGalleryIndex !== galleryIndex;
              return (
                <img
                  key={`${galleryIndex}-${idx}`}
                  src={image.src}
                  alt={image.alt}
                  className={`h-[500px] sm:h-[600px] w-auto object-cover rounded-lg shadow-lg border-4 border-white ${
                    isNew ? "animate-slide-in" : "animate-slide-out"
                  }`}
                  style={{
                    animation: isNew
                      ? "slideIn 2.5s ease-out"
                      : `slideOut 2.5s ease-in forwards`,
                  }}
                />
              );
            })}
          </div>

          <button
            onClick={handleNext}
            className="flex items-center justify-center p-1 sm:p-2 rounded-full bg-white/20 hover:bg-white/40 transition-colors border-2 border-white flex-shrink-0"
          >
            <ChevronRight className="w-5 sm:w-6 h-5 sm:h-6 text-white" />
          </button>
        </div>

        {/* Desktop layout: 3 images */}
        <div className="hidden md:flex items-center justify-center gap-2 sm:gap-4 md:gap-6 flex-wrap md:flex-nowrap w-full max-w-7xl">
          <button
            onClick={handlePrev}
            className="flex items-center justify-center p-1 sm:p-2 md:p-3 rounded-full bg-white/20 hover:bg-white/40 transition-colors border-2 border-white flex-shrink-0"
          >
            <ChevronLeft className="w-5 sm:w-6 md:w-8 h-5 sm:h-6 md:h-8 text-white" />
          </button>

          <div className="flex gap-3 sm:gap-4 md:gap-6 justify-center flex-wrap md:flex-nowrap overflow-x-auto">
            {currentImages.map((image, idx) => {
              const isNew = prevGalleryIndex !== galleryIndex;
              return (
                <img
                  key={`${galleryIndex}-${idx}`}
                  src={image.src}
                  alt={image.alt}
                  className={`h-40 sm:h-56 md:h-[500px] w-auto object-cover rounded-lg shadow-lg border-4 border-white flex-shrink-0 ${
                    isNew ? "animate-slide-in" : "animate-slide-out"
                  }`}
                  style={{
                    animation: isNew
                      ? "slideIn 2.5s ease-out"
                      : `slideOut 2.5s ease-in forwards`,
                  }}
                />
              );
            })}
          </div>

          <button
            onClick={handleNext}
            className="flex items-center justify-center p-1 sm:p-2 md:p-3 rounded-full bg-white/20 hover:bg-white/40 transition-colors border-2 border-white flex-shrink-0"
          >
            <ChevronRight className="w-5 sm:w-6 md:w-8 h-5 sm:h-6 md:h-8 text-white" />
          </button>
        </div>

        <button
          onClick={() => {
            window.open(
              "/carta.pdf",
              "_blank"
            );
          }}
          className="mt-6 md:mt-8 px-6 sm:px-8 md:px-10 py-2 sm:py-3 md:py-4 bg-transparent text-white font-semibold text-sm sm:text-base md:text-lg rounded-full border-2 border-white hover:bg-white/10 transition-colors cursor-pointer flex items-center justify-center"
          style={{ fontFamily: "Higuen Serif" }}
        >
          <span style={{ transform: "translateY(-2px)" }}>CARTA</span>
        </button>
      </section>

      {/* Tradition and Contact Sections */}
      {sections.slice(2).map((section) => (
        <section
          key={section.id}
          id={section.id}
          className={section.id === "tradition" ? "h-auto w-full px-4 py-16 bg-stone-50" : section.id === "contact" ? "h-auto md:h-screen w-full flex items-center justify-center px-4 py-8 md:py-16" : "h-screen w-full flex items-center justify-center px-4"}
          style={{ backgroundColor: section.id === "contact" ? "#B7A89A" : "#faf8f3" }}
        >
          {section.id === "tradition" && (
            <div className="w-full max-w-6xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20 justify-items-center">
                {/* Horno de Leña */}
                <div className="flex flex-col gap-4">
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2F9e6ee5613b514134a29be9b2859f58fb?format=webp&width=800&height=1200"
                    alt="Horno de Leña"
                    className="w-full aspect-square object-cover"
                  />
                  <div className="flex flex-col gap-3">
                    <h3 className="text-lg md:text-xl font-medium text-amber-950 text-center" style={{ fontFamily: "Higuen Serif" }}>
                      <div>HORNO DE</div>
                      <div>LEÑA</div>
                    </h3>
                    <p className="text-xs md:text-sm leading-relaxed text-amber-950 text-center" style={{ fontFamily: "Quicksand" }}>
                      Nuestro horno de leña está construido con base de piedra como era tradición.<br />
                      <br />
                      La base de piedra ayuda a mantener los lípidos sin alterar la masa. Combinando con el ahumado de la mejor leña de olivo, adquirimos un estimulante y singular perfume, que cede a un gusto superior, crujiente y exquisito.
                    </p>
                  </div>
                </div>

                {/* Valores y Tradiciones */}
                <div className="hidden md:flex flex-col gap-4">
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2Ff5b51c7fad13423f813cc1c59b62d2e6?format=webp&width=800&height=1200"
                    alt="Valores y Tradiciones"
                    className="w-full aspect-square object-cover"
                  />
                  <div className="flex flex-col gap-3">
                    <h3 className="text-lg md:text-xl font-medium text-amber-950 text-center" style={{ fontFamily: "Higuen Serif" }}>
                      <div>VALORES Y</div>
                      <div>TRADICIONES</div>
                      <div>ITALIANAS</div>
                    </h3>
                    <p className="text-xs md:text-sm leading-relaxed text-amber-950 text-center" style={{ fontFamily: "Quicksand" }}>
                      El arte de nuestro acogedor restaurante, donde demostramos la pasión que sentimos al detalle.<br />
                      <br />
                      Junto a la ayuda del artista que realizó estos esmerados trabajos.
                    </p>
                  </div>
                </div>

                {/* Producto Masa Madre */}
                <div className="flex flex-col gap-4">
                  <img
                    src="https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2Fdabcb8d3c4ff490ea8096efb01a2bcf7?format=webp&width=800&height=1200"
                    alt="Producto Masa Madre"
                    className="w-full aspect-square object-cover"
                  />
                  <div className="flex flex-col gap-3">
                    <h3 className="text-lg md:text-xl font-medium text-amber-950 text-center" style={{ fontFamily: "Higuen Serif" }}>
                      <div>PRODUCTO</div>
                      <div>MASA MADRE</div>
                    </h3>
                    <p className="text-xs md:text-sm leading-relaxed text-amber-950 text-center" style={{ fontFamily: "Quicksand" }}>
                      La masa madre es una de las técnicas más antiguas que existe desde muchos años, nuestra masa se deja en reposo mínimo una semana antes de ser servida al cliente.<br />
                      <br />
                      Con esta técnica logramos satisfacer al cliente con una pre digestión ligera.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}
          {section.id === "contact" && (
            <div className="w-full flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
              {/* Image and button (hidden on mobile) */}
              <div className="hidden md:flex flex-1 h-screen relative w-full">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2F276226af20c5477a85015b92ab0b0c0b%2Fd28d2e5e0f344842aa9f27c1588901ec?format=webp&width=1920&height=2560"
                  alt="Vilafranca del Penedès"
                  className="w-full h-full object-cover"
                  style={{ objectPosition: "20% center" }}
                />
                <a
                  href="https://maps.app.goo.gl/5eisLCkCL7sbLYHq5"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <button className="px-8 py-3 bg-white/10 text-amber-900 font-semibold rounded-lg hover:bg-white/20 transition-colors border-2 border-amber-900" style={{ fontFamily: "Quicksand", transform: "translateY(50px)" }}>
                    Google Maps
                  </button>
                </a>
              </div>

              {/* Button only on mobile */}
              <div className="md:hidden w-full flex items-center justify-center py-8">
                <a
                  href="https://maps.app.goo.gl/5eisLCkCL7sbLYHq5"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="px-8 py-3 bg-white/10 text-amber-900 font-semibold rounded-lg hover:bg-white/20 transition-colors border-2 border-amber-900" style={{ fontFamily: "Quicksand" }}>
                    Google Maps
                  </button>
                </a>
              </div>
              <div className="w-full md:max-w-xs md:pr-8 px-4 sm:px-0">
                <div className="text-left">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-medium mb-6 text-white" style={{ fontFamily: "Higuen Serif" }}>
                  CONTACTO
                </h2>
                <p className="text-xs sm:text-sm md:text-base leading-relaxed text-white mb-4" style={{ fontFamily: "Quicksand" }}>
                  <strong>Tel. - Restaurante y entrega a domicilio:</strong> +34 938 90 06 49<br />
                  <br />
                  <strong>Reservas:</strong> +34 628 444 185<br />
                  reservas@lallardelavila.com<br />
                  <br />
                  <strong>Contacto Administración:</strong><br />
                  gestiones@lallardelavila.com<br />
                  <br />
                  <strong>Dirección</strong><br />
                  La Llar de la Vila<br />
                  Rambla de Nostra Senyora 39<br />
                  Vilafranca del Penedès 08720<br />
                  <br />
                  <strong>Horario comercial</strong><br />
                  Lunes: 19:30 h - 00:00h<br />
                  Martes: 19:30 h - 00:00h<br />
                  Miércoles: 19:30 h - 00:00h<br />
                  Jueves: 19:30 h - 00:00 h<br />
                  Viernes: 19:30 h - 00:00 h<br />
                  Sábado: 19:30 h - 00:00 h<br />
                  Domingo: 19:30 h - 00:00 h<br />
                  <br />
                  Abierto todos los festivos y vigilias
                </p>
              </div>
            </div>
            </div>
          )}
          {section.id !== "tradition" && section.id !== "contact" && (
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center" style={{ fontFamily: "Higuen Serif" }}>
              {section.title}
            </h1>
          )}
        </section>
      ))}
    </div>
  );
}
