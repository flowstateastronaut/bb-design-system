import "./Card.css";

export default function Card({
  variant = "default",
  padding,
  onClick,
  children,
}) {
  return (
    <div
      className={`card card--${variant}`}
      style={padding ? { padding } : undefined}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
