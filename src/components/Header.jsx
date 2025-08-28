export default function Header() {
  return (
    <>
      {/* TOP STRIP */}
      <div className="topbar small text-white">
        <div className="container d-flex justify-content-between">
          <div>Particulares</div>
          <div className="d-flex gap-3">
            <a className="link-light text-decoration-none" href="#">
              Empresas
            </a>
            <a className="link-light text-decoration-none" href="#">
              Ayuda
            </a>
            <a className="link-light text-decoration-none" href="#">
              Trabaja con nosotros
            </a>
          </div>
        </div>
      </div>

      {/* NAV PRINCIPAL */}
      <nav className="navbar navbar-expand-lg bg-white sticky-top shadow-sm">
        <div className="container">
          {/* Brand */}
          <a className="navbar-brand fw-bold" href="#">
            Prima
          </a>

          {/* Botón hamburguesa */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Fibra
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Móvil
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Fibra y móvil
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Cobertura
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#form">
                  Contacto
                </a>
              </li>

              {/* Botón solo en escritorio */}
              <li className="nav-item d-none d-lg-block">
                <a
                  className="btn btn-danger rounded-pill px-3 fw-semibold"
                  href="#form"
                >
                  TE LLAMAMOS
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}
