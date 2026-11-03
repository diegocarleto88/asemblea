export function StateLine({
  text,
  action,
}: {
  text: string;
  action?: { label: string; onClick: () => void };
}) {
  return (
    <div className="state">
      <p>{text}</p>
      {action && (
        <button type="button" className="btn ghost" onClick={action.onClick}>
          {action.label}
        </button>
      )}
    </div>
  );
}
