import "./Typography.css";

const variantTags = {
  display: "p",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  "body-lg": "p",
  body: "p",
  "body-sm": "p",
  caption: "p",
  label: "span",
  mono: "p",
};

export default function Typography({ variant = "body", as, children, className = "", ...props }) {
  const Tag = as ?? variantTags[variant] ?? "p";

  return (
    <Tag
      className={`typography typography--${variant}${className ? ` ${className}` : ""}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
