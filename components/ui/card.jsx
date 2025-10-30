export function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-xl bg-white shadow-md border border-orange-200 overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}

export function CardContent({ children, className = "" }) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}

