export default function Header() {
  return (
    <nav className="navbar app-navbar">
      <div className="container-xl">
        <a className="navbar-brand d-flex align-items-center gap-2 fw-semibold" href="/">
          <span className="brand-icon">
            <i className="bi bi-lightning-charge-fill" />
          </span>
          Energy Usage Tracker
        </a>
        <span className="navbar-text small d-none d-md-inline">React · FastAPI · SQLite</span>
      </div>
    </nav>
  );
}
