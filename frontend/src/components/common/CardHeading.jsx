export default function CardHeading({ icon, tone = "primary", title, subtitle, children }) {
  return (
    <div className="card-heading">
      <div className="d-flex align-items-center gap-2">
        <span className={`heading-icon bg-${tone}-subtle text-${tone}`}>
          <i className={`bi ${icon}`} />
        </span>
        <div>
          <h2>{title}</h2>
          {subtitle && <div className="card-subtitle">{subtitle}</div>}
        </div>
      </div>
      {children}
    </div>
  );
}
