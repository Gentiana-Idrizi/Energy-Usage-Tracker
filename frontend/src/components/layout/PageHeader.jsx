export default function PageHeader({ title, description, actions }) {
  return (
    <div className="page-header d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3 mb-4">
      <div>
        <h1 className="h3 mb-1">{title}</h1>
        {description && <p className="text-secondary mb-0">{description}</p>}
      </div>
      {actions}
    </div>
  );
}
