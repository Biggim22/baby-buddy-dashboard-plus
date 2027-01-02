import { Help } from "./DisplayOptions";
export default function SectionCard({ title, icon, children, color, actions, style, className = "", help, onAdd, addLabel }) {
  return (
    <div className={`section-card ${className}`}
      style={{
        background: "var(--card-bg)",
        borderRadius: 16,
        border: "1px solid var(--border)",
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        className="section-heading"
        style={{
          padding: "var(--section-top, 14px 16px 4px)",
          display: "flex",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            background: `${color}15`,
            color: color,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 14,
          }}
        >
          {icon}
        </div>
        <span
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: "var(--text)",
            letterSpacing: "-0.01em",
            flex: 1,
          }}
        >
          {title}
        </span>
        {onAdd && <button className="section-add" type="button" aria-label={addLabel || title} onClick={onAdd}>＋</button>}
        {help && <Help label={title}>{help}</Help>}
        {actions}
      </div>
      <div style={{ padding: "var(--section-body, 8px 16px 14px)" }}>{children}</div>
    </div>
  );
}
