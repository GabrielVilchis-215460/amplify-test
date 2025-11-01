import { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [menuActive, setMenuActive] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderContainerRef = useRef(null);

  // Datos de exponentes
  const exponents = [
    {
      id: 1,
      name: "Takashi Shimizu",
      role: "Director",
      description: "Creador de la icónica saga 'Ju-on' (The Grudge), que redefine el terror a través de maldiciones que trascienden el tiempo y el espacio.",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'><rect width='300' height='200' fill='%23333'/><text x='50%' y='50%' font-family='Arial' font-size='24' fill='%23fff' text-anchor='middle' dominant-baseline='middle'>Takashi Shimizu</text></svg>"
    },
    {
      id: 2,
      name: "Hideo Nakata",
      role: "Director",
      description: "Director de 'Ringu' (The Ring), película que popularizó el J-Horror a nivel internacional con su enfoque en el terror psicológico.",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'><rect width='300' height='200' fill='%23333'/><text x='50%' y='50%' font-family='Arial' font-size='24' fill='%23fff' text-anchor='middle' dominant-baseline='middle'>Hideo Nakata</text></svg>"
    },
    {
      id: 3,
      name: "Kōji Shiraishi",
      role: "Director",
      description: "Conocido por su trabajo en el found footage japonés, especialmente con 'Noroi: The Curse', una obra maestra del terror documental.",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='200' viewBox='0 0 300 200'><rect width='300' height='200' fill='%23333'/><text x='50%' y='50%' font-family='Arial' font-size='24' fill='%23fff' text-anchor='middle' dominant-baseline='middle'>Kōji Shiraishi</text></svg>"
    }
  ];

  // Datos de películas
  const movies = [
    {
      id: 1,
      title: "Ju-on: The Grudge",
      year: "2002",
      description: "Una maldición nacida de una muerte violenta se propaga, afectando a todos los que entran en contacto con ella.",
      poster: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='400' viewBox='0 0 300 400'><rect width='300' height='400' fill='%23444'/><text x='50%' y='50%' font-family='Arial' font-size='20' fill='%23fff' text-anchor='middle' dominant-baseline='middle'>Ju-on: The Grudge</text></svg>"
    },
    {
      id: 2,
      title: "Ringu",
      year: "1998",
      description: "Una periodista investiga una cinta de video maldita que mata a quien la ve después de siete días.",
      poster: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='400' viewBox='0 0 300 400'><rect width='300' height='400' fill='%23444'/><text x='50%' y='50%' font-family='Arial' font-size='20' fill='%23fff' text-anchor='middle' dominant-baseline='middle'>Ringu</text></svg>"
    },
    {
      id: 3,
      title: "Dark Water",
      year: "2002",
      description: "Una madre soltera y su hija se mudan a un apartamento donde fenómenos sobrenaturales los acechan.",
      poster: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='400' viewBox='0 0 300 400'><rect width='300' height='400' fill='%23444'/><text x='50%' y='50%' font-family='Arial' font-size='20' fill='%23fff' text-anchor='middle' dominant-baseline='middle'>Dark Water</text></svg>"
    }
  ];

  // Función para el menú móvil
  const toggleMenu = () => {
    setMenuActive(!menuActive);
  };

  // Funciones para el slider
  const nextSlide = () => {
    if (currentSlide < movies.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  // Smooth scroll
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      setMenuActive(false);
    }
  };

  // Efecto para actualizar el slider
  useEffect(() => {
    if (sliderContainerRef.current) {
      const slideWidth = 300 + 32; // Ancho + margen
      sliderContainerRef.current.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
    }
  }, [currentSlide]);

  return (
    <div className="App">
      {/* Header */}
      <header>
        <nav className="navbar">
          <a href="#" className="logo" onClick={(e) => { e.preventDefault(); scrollToSection('inicio'); }}>
            J-HORROR
          </a>
          <ul className={`nav-links ${menuActive ? 'active' : ''}`}>
            <li><a href="#inicio" onClick={(e) => { e.preventDefault(); scrollToSection('inicio'); }}>Inicio</a></li>
            <li><a href="#exponentes" onClick={(e) => { e.preventDefault(); scrollToSection('exponentes'); }}>Exponentes</a></li>
            <li><a href="#peliculas" onClick={(e) => { e.preventDefault(); scrollToSection('peliculas'); }}>Películas</a></li>
            <li><a href="#sobre" onClick={(e) => { e.preventDefault(); scrollToSection('sobre'); }}>Sobre el J-Horror</a></li>
          </ul>
          <div className="menu-toggle" onClick={toggleMenu}>☰</div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="hero" id="inicio">
        <div className="hero-content">
          <h1>Explora el Mundo del J-Horror</h1>
          <p>Sumérgete en el terror psicológico y sobrenatural que ha definido el cine de horror japonés y ha influenciado al mundo entero.</p>
          <a href="#exponentes" className="cta-button" onClick={(e) => { e.preventDefault(); scrollToSection('exponentes'); }}>
            Descubre los Maestros
          </a>
        </div>
      </section>

      {/* Sección de Exponentes */}
      <section id="exponentes">
        <div className="container">
          <h2 className="section-title">Exponentes del J-Horror</h2>
          <div className="exponents-grid">
            {exponents.map((exponent) => (
              <div key={exponent.id} className="exponent-card">
                <img src={exponent.image} alt={exponent.name} className="exponent-img" />
                <div className="exponent-content">
                  <h3 className="exponent-name">{exponent.name}</h3>
                  <p className="exponent-role">{exponent.role}</p>
                  <p>{exponent.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sección de Películas */}
      <section id="peliculas" style={{backgroundColor: 'var(--dark-bg)'}}>
        <div className="container">
          <h2 className="section-title">Películas Icónicas</h2>
          <div className="movies-slider">
            <div className="movies-container" ref={sliderContainerRef}>
              {movies.map((movie) => (
                <div key={movie.id} className="movie-slide">
                  <img src={movie.poster} alt={movie.title} className="movie-poster" />
                  <div className="movie-info">
                    <h3 className="movie-title">{movie.title}</h3>
                    <p className="movie-year">{movie.year}</p>
                    <p>{movie.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="slider-controls">
              <button className="slider-btn prev" onClick={prevSlide}>Anterior</button>
              <button className="slider-btn next" onClick={nextSlide}>Siguiente</button>
            </div>
          </div>
        </div>
      </section>

      {/* Sección Sobre el J-Horror */}
      <section id="sobre">
        <div className="container">
          <h2 className="section-title">Sobre el J-Horror</h2>
          <div style={{maxWidth: '800px', margin: '0 auto'}}>
            <p>El J-Horror (Japanese Horror) es un género cinematográfico que se caracteriza por su enfoque en el terror psicológico, la atmósfera opresiva y la tensión constante, en lugar de recurrir a escenas de gore explícito.</p>
            <p style={{marginTop: '1.5rem'}}>Algunas características distintivas del J-Horror incluyen:</p>
            <ul style={{marginTop: '1rem', paddingLeft: '1.5rem'}}>
              <li>Énfasis en fantasmas (Yūrei) y espíritus vengativos</li>
              <li>Maldiciones que se transmiten como virus</li>
              <li>Ambientación en espacios cotidianos que se vuelven siniestros</li>
              <li>Uso del suspense y la anticipación en lugar del susto fácil</li>
              <li>Exploración de temas como la culpa, la venganza y el karma</li>
            </ul>
            <p style={{marginTop: '1.5rem'}}>El J-Horror ha influenciado profundamente el cine de terror occidental, con numerosas adaptaciones y reinterpretaciones de sus obras más emblemáticas.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <h3>J-HORROR</h3>
          <p>Explorando las profundidades del terror japonés</p>
          <div className="social-links">
            <a href="#">Facebook</a>
            <a href="#">Twitter</a>
            <a href="#">Instagram</a>
            <a href="#">YouTube</a>
          </div>
          <p className="copyright">&copy; 2023 J-Horror Project. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;