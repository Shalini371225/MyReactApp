import { useState } from "react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Images provided by you
  const images = {
    hero:
      "https://i.pinimg.com/originals/36/80/b1/3680b1ea39cbe4ec8c88f23e4e5ae2fd.jpg",

    profile:
      "https://wallpaperbat.com/img/123855016-thalapathy-hd-wallpaper.jpg",

    varisu:
      "https://w0.peakpx.com/wallpaper/126/452/HD-wallpaper-varisu-vijay-walking-with-bag-vijay-actor-thalapathy.jpg",

    portrait:
      "https://i.pinimg.com/736x/9d/ca/99/9dca99ce38e45ff79a70aeeb0e632d67.jpg",

    stylish:
      "https://i.pinimg.com/originals/b4/cf/bc/b4cfbc633c50a8a8901a3008e47b4e8a.jpg",
  };

  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}

      <header className="navbar">
        <div className="nav-container">

          <a href="#home" className="logo" onClick={closeMenu}>
            VIJAY<span>.</span>
          </a>

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <nav className={menuOpen ? "nav-links active" : "nav-links"}>
            <a href="#home" onClick={closeMenu}>
              Home
            </a>

            <a href="#about" onClick={closeMenu}>
              About
            </a>

            <a href="#career" onClick={closeMenu}>
              Career
            </a>

            <a href="#movies" onClick={closeMenu}>
              Movies
            </a>

            <a href="#awards" onClick={closeMenu}>
              Awards
            </a>

            <a href="#gallery" onClick={closeMenu}>
              Gallery
            </a>

            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
          </nav>
        </div>
      </header>


      {/* ================= HERO ================= */}

      <section id="home" className="hero">

        <div className="hero-background">
          <img
            src={images.hero}
            alt="Thalapathy Vijay"
          />
        </div>

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <p className="hero-subtitle">
            THE ACTOR • THE STAR • THE ICON
          </p>

          <h1>
            THALAPATHY
            <span>VIJAY</span>
          </h1>

          <p className="hero-description">
            Celebrating the cinematic journey, achievements,
            memorable movies and legacy of Thalapathy Vijay.
          </p>

          <div className="hero-buttons">

            <a href="#about" className="primary-button">
              Explore Profile
            </a>

            <a href="#movies" className="secondary-button">
              View Movies
            </a>

          </div>

        </div>

        <div className="scroll-down">
          <span>SCROLL</span>
          <div></div>
        </div>

      </section>


      {/* ================= ABOUT ================= */}

      <section id="about" className="section about-section">

        <div className="section-heading">
          <div className="heading-number">
            01
          </div>

          <div>
            <p>GET TO KNOW</p>
            <h2>About Vijay</h2>
          </div>
        </div>


        <div className="about-content">

          <div className="about-image-wrapper">

            <div className="image-frame"></div>

            <img
              src={images.profile}
              alt="Vijay Profile"
              className="about-image"
            />

            <div className="image-caption">
              <span>THALAPATHY</span>
              <strong>VIJAY</strong>
            </div>

          </div>


          <div className="about-details">

            <p className="intro-text">
              Joseph Vijay Chandrasekhar, popularly known as
              <strong> Thalapathy Vijay</strong>, is one of the
              most celebrated actors in Tamil cinema.
            </p>

            <p>
              Vijay began his journey in cinema as a child artist
              and later established himself as one of the leading
              stars of Tamil cinema. His energetic performances,
              dance, screen presence and connection with audiences
              have made him a widely recognized name.
            </p>

            <p>
              Throughout his career, he has appeared in numerous
              commercially successful and memorable films across
              different genres.
            </p>


            <div className="profile-details">

              <div className="detail-item">
                <span>FULL NAME</span>
                <strong>Joseph Vijay Chandrasekhar</strong>
              </div>

              <div className="detail-item">
                <span>POPULARLY KNOWN AS</span>
                <strong>Thalapathy Vijay</strong>
              </div>

              <div className="detail-item">
                <span>PROFESSION</span>
                <strong>Actor • Singer</strong>
              </div>

              <div className="detail-item">
                <span>INDUSTRY</span>
                <strong>Tamil Cinema</strong>
              </div>

              <div className="detail-item">
                <span>DEBUT FILM</span>
                <strong>Naalaiya Theerpu</strong>
              </div>

              <div className="detail-item">
                <span>KNOWN FOR</span>
                <strong>Acting • Dance • Screen Presence</strong>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= IMAGE BREAK ================= */}

      <section className="image-banner">

        <img
          src={images.stylish}
          alt="Vijay"
        />

        <div className="banner-overlay"></div>

        <div className="banner-text">
          <span>ONE MAN</span>
          <h2>ONE LEGACY</h2>
        </div>

      </section>


      {/* ================= CAREER ================= */}

      <section id="career" className="section career-section">

        <div className="section-heading">

          <div className="heading-number">
            02
          </div>

          <div>
            <p>THE JOURNEY</p>
            <h2>Career</h2>
          </div>

        </div>


        <div className="career-layout">

          <div className="career-image">

            <img
              src={images.varisu}
              alt="Vijay Varisu"
            />

            <div className="career-image-text">
              THALAPATHY
            </div>

          </div>


          <div className="timeline">

            <div className="timeline-item">

              <div className="timeline-year">
                1992
              </div>

              <div className="timeline-content">
                <h3>Acting Debut</h3>

                <p>
                  Vijay made his debut as a lead actor with
                  Naalaiya Theerpu.
                </p>
              </div>

            </div>


            <div className="timeline-item">

              <div className="timeline-year">
                1996
              </div>

              <div className="timeline-content">
                <h3>Poove Unakkaga</h3>

                <p>
                  The film became an important milestone in his
                  early career and helped establish him with
                  Tamil audiences.
                </p>
              </div>

            </div>


            <div className="timeline-item">

              <div className="timeline-year">
                2004
              </div>

              <div className="timeline-content">
                <h3>Ghilli</h3>

                <p>
                  Ghilli became a major commercial success and
                  remains one of the memorable films of his career.
                </p>
              </div>

            </div>


            <div className="timeline-item">

              <div className="timeline-year">
                2012
              </div>

              <div className="timeline-content">
                <h3>Thuppakki</h3>

                <p>
                  Thuppakki marked another major success and
                  showcased Vijay in an action-oriented role.
                </p>
              </div>

            </div>


            <div className="timeline-item">

              <div className="timeline-year">
                2017
              </div>

              <div className="timeline-content">
                <h3>Mersal</h3>

                <p>
                  Mersal became a major commercial success and
                  featured Vijay in multiple roles.
                </p>
              </div>

            </div>


            <div className="timeline-item">

              <div className="timeline-year">
                2023
              </div>

              <div className="timeline-content">
                <h3>Leo</h3>

                <p>
                  Leo became one of the major films associated
                  with Vijay's career in the 2020s.
                </p>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= MOVIES ================= */}

      <section id="movies" className="section movies-section">

        <div className="section-heading">

          <div className="heading-number">
            03
          </div>

          <div>
            <p>FILMOGRAPHY</p>
            <h2>Popular Movies</h2>
          </div>

        </div>


        <div className="movie-grid">

          <div className="movie-card">

            <div className="movie-image">

              <img
                src={images.portrait}
                alt="Ghilli Vijay"
              />

              <div className="movie-number">
                01
              </div>

            </div>

            <div className="movie-info">
              <span>2004</span>
              <h3>Ghilli</h3>
              <p>Action • Romance • Sports</p>
            </div>

          </div>


          <div className="movie-card">

            <div className="movie-image">

              <img
                src={images.hero}
                alt="Thuppakki Vijay"
              />

              <div className="movie-number">
                02
              </div>

            </div>

            <div className="movie-info">
              <span>2012</span>
              <h3>Thuppakki</h3>
              <p>Action • Thriller</p>
            </div>

          </div>


          <div className="movie-card">

            <div className="movie-image">

              <img
                src={images.stylish}
                alt="Mersal Vijay"
              />

              <div className="movie-number">
                03
              </div>

            </div>

            <div className="movie-info">
              <span>2017</span>
              <h3>Mersal</h3>
              <p>Action • Drama • Thriller</p>
            </div>

          </div>


          <div className="movie-card">

            <div className="movie-image">

              <img
                src={images.profile}
                alt="Master Vijay"
              />

              <div className="movie-number">
                04
              </div>

            </div>

            <div className="movie-info">
              <span>2021</span>
              <h3>Master</h3>
              <p>Action • Drama</p>
            </div>

          </div>


          <div className="movie-card">

            <div className="movie-image">

              <img
                src={images.varisu}
                alt="Varisu Vijay"
              />

              <div className="movie-number">
                05
              </div>

            </div>

            <div className="movie-info">
              <span>2023</span>
              <h3>Varisu</h3>
              <p>Family • Drama</p>
            </div>

          </div>


          <div className="movie-card">

            <div className="movie-image">

              <img
                src={images.portrait}
                alt="Leo Vijay"
              />

              <div className="movie-number">
                06
              </div>

            </div>

            <div className="movie-info">
              <span>2023</span>
              <h3>Leo</h3>
              <p>Action • Thriller</p>
            </div>

          </div>

        </div>

      </section>


      {/* ================= AWARDS ================= */}

      <section id="awards" className="section awards-section">

        <div className="section-heading">

          <div className="heading-number">
            04
          </div>

          <div>
            <p>RECOGNITION</p>
            <h2>Awards & Achievements</h2>
          </div>

        </div>


        <div className="awards-grid">

          <div className="award-card">
            <div className="award-icon">★</div>
            <span>01</span>
            <h3>Film Recognition</h3>
            <p>
              Recognized for memorable performances across
              different stages of his cinematic career.
            </p>
          </div>


          <div className="award-card">
            <div className="award-icon">★</div>
            <span>02</span>
            <h3>Popular Star</h3>
            <p>
              Known for a strong connection with audiences and
              an extensive fan following.
            </p>
          </div>


          <div className="award-card">
            <div className="award-icon">★</div>
            <span>03</span>
            <h3>Box Office Success</h3>
            <p>
              Several films in his career have achieved major
              commercial success.
            </p>
          </div>


          <div className="award-card">
            <div className="award-icon">★</div>
            <span>04</span>
            <h3>Global Fan Base</h3>
            <p>
              Vijay has a large audience and fan community
              across different parts of the world.
            </p>
          </div>

        </div>

      </section>


      {/* ================= GALLERY ================= */}

      <section id="gallery" className="section gallery-section">

        <div className="section-heading">

          <div className="heading-number">
            05
          </div>

          <div>
            <p>VISUAL MOMENTS</p>
            <h2>Gallery</h2>
          </div>

        </div>


        <div className="gallery-grid">

          <div className="gallery-item large">

            <img
              src={images.hero}
              alt="Vijay Gallery"
            />

            <div className="gallery-overlay">
              <span>01</span>
              <h3>Thalapathy</h3>
            </div>

          </div>


          <div className="gallery-item">

            <img
              src={images.profile}
              alt="Vijay Gallery"
            />

            <div className="gallery-overlay">
              <span>02</span>
              <h3>Star</h3>
            </div>

          </div>


          <div className="gallery-item">

            <img
              src={images.varisu}
              alt="Vijay Gallery"
            />

            <div className="gallery-overlay">
              <span>03</span>
              <h3>Style</h3>
            </div>

          </div>


          <div className="gallery-item">

            <img
              src={images.portrait}
              alt="Vijay Gallery"
            />

            <div className="gallery-overlay">
              <span>04</span>
              <h3>Vijay</h3>
            </div>

          </div>


          <div className="gallery-item large">

            <img
              src={images.stylish}
              alt="Vijay Gallery"
            />

            <div className="gallery-overlay">
              <span>05</span>
              <h3>Icon</h3>
            </div>

          </div>

        </div>

      </section>


      {/* ================= CONTACT ================= */}

      <section id="contact" className="contact-section">

        <div className="contact-image">

          <img
            src={images.profile}
            alt="Vijay"
          />

          <div className="contact-overlay"></div>

        </div>


        <div className="contact-content">

          <p>THANK YOU FOR VISITING</p>

          <h2>
            THE JOURNEY
            <br />
            <span>CONTINUES.</span>
          </h2>

          <p className="contact-text">
            A profile celebrating the movies, moments and
            cinematic journey of Thalapathy Vijay.
          </p>

          <a href="#home" className="primary-button">
            Back To Top
          </a>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer>

        <div className="footer-logo">
          VIJAY<span>.</span>
        </div>

        <p>
          Thalapathy Vijay — Actor Profile
        </p>

        <div className="footer-line"></div>

        <small>
          © 2026 Vijay Profile Website. All Rights Reserved.
        </small>

      </footer>

    </div>
  );
}

export default App;