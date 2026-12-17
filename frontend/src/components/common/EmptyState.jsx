export default function EmptyState({ icon, message }) {
  return (
    <div className="empty-state">
      <i className={`bi ${icon}`} />
      {message}
    </div>
  );
}
