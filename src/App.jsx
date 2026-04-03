import { useState } from "react";
import "./tokens/index.css";
import Button from "./components/Button/Button";
import Typography from "./components/Typography/Typography";
import Card from "./components/Card/Card";

const colorTokens = [
  { name: "surface-base",    label: "Surface / Base",    var: "--color-surface-base" },
  { name: "surface-raised",  label: "Surface / Raised",  var: "--color-surface-raised" },
  { name: "surface-overlay", label: "Surface / Overlay", var: "--color-surface-overlay" },
  { name: "action-default",  label: "Action / Default",  var: "--color-action-default" },
  { name: "spatial-default", label: "Spatial / Default", var: "--color-spatial-default" },
  { name: "accent-default",  label: "Accent / Default",  var: "--color-accent-default" },
  { name: "error-default",   label: "Error / Default",   var: "--color-error-default" },
  { name: "text-primary",    label: "Text / Primary",    var: "--color-text-primary" },
  { name: "text-muted",      label: "Text / Muted",      var: "--color-text-muted" },
  { name: "border-subtle",   label: "Border / Subtle",   var: "--color-border-subtle" },
];

export default function App() {
  const [theme, setTheme] = useState("dark");

  const toggleTheme = () =>
    setTheme((t) => (t === "dark" ? "light" : "dark"));

  return (
    <div
      data-theme={theme === "light" ? "light" : undefined}
      style={{
        minHeight: "100vh",
        backgroundColor: "var(--color-surface-base)",
        color: "var(--color-text-primary)",
        padding: "var(--space-12) var(--space-8)",
      }}
    >
      <header style={{ marginBottom: "var(--space-12)" }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "var(--space-4)",
            marginBottom: "var(--space-2)",
          }}
        >
          <h1
            style={{
              fontSize: "var(--font-size-3xl)",
              fontWeight: "var(--font-weight-bold)",
              letterSpacing: "-0.02em",
            }}
          >
            Boone Design System
          </h1>

          <button
            onClick={toggleTheme}
            style={{
              background: "var(--color-surface-raised)",
              color: "var(--color-text-primary)",
              border: "1px solid var(--color-border-subtle)",
              borderRadius: "var(--radius-md)",
              padding: "var(--space-2) var(--space-4)",
              fontSize: "var(--font-size-sm)",
              fontWeight: "var(--font-weight-medium)",
              cursor: "pointer",
              fontFamily: "var(--font-body)",
            }}
          >
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
        </div>

        <p style={{ color: "var(--color-text-muted)", fontSize: "var(--font-size-sm)" }}>
          Color tokens — {theme} mode
        </p>
      </header>

      <section style={{ marginBottom: "var(--space-16)" }}>
        <SectionHeading>Typography</SectionHeading>

        {[
          { variant: "display",  text: "The geometry of space defines the structure of thought" },
          { variant: "h1",       text: "The geometry of space defines the structure of thought" },
          { variant: "h2",       text: "The geometry of space defines the structure of thought" },
          { variant: "h3",       text: "The geometry of space defines the structure of thought" },
          { variant: "h4",       text: "The geometry of space defines the structure of thought" },
          { variant: "body-lg",  text: "Type gives form to thought and rhythm to silence." },
          { variant: "body",     text: "Type gives form to thought and rhythm to silence." },
          { variant: "body-sm",  text: "Type gives form to thought and rhythm to silence." },
          { variant: "caption",  text: "Type gives form to thought and rhythm to silence." },
          { variant: "label",    text: "Type gives form to thought and rhythm to silence." },
          { variant: "mono",     text: "Type gives form to thought and rhythm to silence." },
        ].map(({ variant, text }) => (
          <div
            key={variant}
            style={{
              borderBottom: "1px solid var(--color-border-subtle)",
              paddingBottom: "var(--space-6)",
              marginBottom: "var(--space-6)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--font-size-xs)",
                color: "var(--color-text-muted)",
                marginBottom: "var(--space-2)",
              }}
            >
              {variant}
            </p>
            <Typography variant={variant}>{text}</Typography>
          </div>
        ))}
      </section>

      <section style={{ marginBottom: "var(--space-16)" }}>
        <SectionHeading>Buttons</SectionHeading>

        {["primary", "secondary", "ghost", "destructive"].map((variant) => (
          <div key={variant} style={{ marginBottom: "var(--space-8)" }}>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--font-size-xs)",
                color: "var(--color-text-muted)",
                marginBottom: "var(--space-3)",
              }}
            >
              {variant}
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", flexWrap: "wrap" }}>
              <Button variant={variant} size="small">Small</Button>
              <Button variant={variant} size="medium">Medium</Button>
              <Button variant={variant} size="large">Large</Button>
              <Button variant={variant} size="medium" disabled>Disabled</Button>
            </div>
          </div>
        ))}
      </section>

      <section style={{ marginBottom: "var(--space-16)" }}>
        <SectionHeading>Cards</SectionHeading>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "var(--space-6)",
          }}
        >
          {/* Default card — typography sample */}
          <Card variant="default">
            <Typography variant="h3" style={{ marginBottom: "var(--space-3)" }}>
              Typographic Foundations
            </Typography>
            <Typography variant="body">
              A cohesive type scale anchors every surface. Contrast, rhythm, and
              hierarchy guide the reader's eye before a single word is parsed.
            </Typography>
          </Card>

          {/* Interactive card — case study */}
          <Card variant="interactive" onClick={() => {}}>
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--font-size-xs)",
                color: "var(--color-spatial-default)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "var(--space-3)",
              }}
            >
              Case Study
            </p>
            <Typography variant="h3" style={{ marginBottom: "var(--space-3)" }}>
              Redesigning the Checkout Flow
            </Typography>
            <Typography variant="body-sm" style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-6)" }}>
              A focused audit of drop-off points cut abandonment by 34% and
              surfaced three previously invisible friction moments.
            </Typography>
            <div style={{ display: "flex", gap: "var(--space-2)", flexWrap: "wrap" }}>
              {["UX Research", "Conversion", "E-commerce"].map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "var(--font-size-xs)",
                    color: "var(--color-text-muted)",
                    background: "var(--color-surface-base)",
                    border: "var(--border-thin) solid var(--color-border-subtle)",
                    borderRadius: "var(--radius-full)",
                    padding: "var(--space-1) var(--space-3)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </Card>

          {/* Featured card — hero moment */}
          <Card variant="featured">
            <p
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--font-size-xs)",
                color: "var(--color-action-default)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: "var(--space-4)",
              }}
            >
              Featured
            </p>
            <Typography variant="display" style={{ marginBottom: "var(--space-4)" }}>
              Design that endures.
            </Typography>
            <Typography variant="body" style={{ color: "var(--color-text-muted)", marginBottom: "var(--space-8)" }}>
              Tokens, components, and patterns built to scale without losing their
              character.
            </Typography>
            <Button variant="primary" size="medium">Explore the system</Button>
          </Card>
        </div>
      </section>

      <section style={{ marginBottom: "var(--space-16)" }}>
        <SectionHeading>Spacing Scale</SectionHeading>

        {[
          { name: "--space-1",  value: "0.25rem" },
          { name: "--space-2",  value: "0.5rem" },
          { name: "--space-3",  value: "0.75rem" },
          { name: "--space-4",  value: "1rem" },
          { name: "--space-5",  value: "1.25rem" },
          { name: "--space-6",  value: "1.5rem" },
          { name: "--space-8",  value: "2rem" },
          { name: "--space-10", value: "2.5rem" },
          { name: "--space-12", value: "3rem" },
          { name: "--space-16", value: "4rem" },
          { name: "--space-20", value: "5rem" },
          { name: "--space-24", value: "6rem" },
          { name: "--space-32", value: "8rem" },
        ].map(({ name, value }) => (
          <div
            key={name}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "var(--space-4)",
              marginBottom: "var(--space-3)",
            }}
          >
            <div
              style={{
                width: `var(${name})`,
                height: `var(${name})`,
                backgroundColor: "var(--color-action-default)",
                borderRadius: "2px",
                flexShrink: 0,
              }}
            />
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--font-size-xs)",
                color: "var(--color-text-muted)",
              }}
            >
              <span style={{ color: "var(--color-text-primary)" }}>{name}</span>
              {" — "}
              {value}
            </div>
          </div>
        ))}
      </section>

      <section>
        <SectionHeading>Color Tokens</SectionHeading>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "var(--space-4)",
          }}
        >
          {colorTokens.map((token) => (
            <ColorSwatch key={token.name} token={token} />
          ))}
        </div>
      </section>
    </div>
  );
}

function SectionHeading({ children }) {
  return (
    <h2
      style={{
        fontSize: "var(--font-size-xs)",
        fontWeight: "var(--font-weight-semibold)",
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "var(--color-text-muted)",
        marginBottom: "var(--space-5)",
      }}
    >
      {children}
    </h2>
  );
}

function ColorSwatch({ token }) {
  const isBorder = token.name === "border-subtle";

  return (
    <div
      style={{
        background: "var(--color-surface-raised)",
        border: "1px solid var(--color-border-subtle)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          height: "80px",
          backgroundColor: `var(${token.var})`,
          borderBottom: isBorder ? "none" : "1px solid var(--color-border-subtle)",
          outline: isBorder ? `3px solid var(${token.var})` : "none",
          outlineOffset: isBorder ? "-3px" : "0",
        }}
      />
      <div style={{ padding: "var(--space-3) var(--space-4)" }}>
        <div
          style={{
            fontSize: "var(--font-size-sm)",
            fontWeight: "var(--font-weight-medium)",
            marginBottom: "var(--space-1)",
          }}
        >
          {token.label}
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--font-size-xs)",
            color: "var(--color-text-muted)",
          }}
        >
          {token.var}
        </div>
      </div>
    </div>
  );
}
