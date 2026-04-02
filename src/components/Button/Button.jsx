import "./Button.css";

export default function Button({
  variant = "primary",
  size = "medium",
  disabled = false,
  onClick,
  type = "button",
  children,
}) {
  return (
    <button
      type={type}
      className={`btn btn--${variant} btn--${size}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
