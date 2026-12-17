export default function Footer() {
  return (
    <footer className="app-footer py-4">
      <div className="container-xl d-flex flex-column flex-sm-row justify-content-between gap-1">
        <span>© {new Date().getFullYear()} Energy Usage Tracker</span>
        <span>Built with React, Bootstrap &amp; FastAPI</span>
      </div>
    </footer>
  );
}
