/* primitives.jsx — small reusable atoms.
   Loaded as text/babel after React + tokens.css + kit.css.
   Globals (window.*): Button, Badge, Card, Eyebrow, BrandWordmark, Reveal,
                       Icon, useScrollReveal */

const { useEffect, useRef, useState } = React;

/* ── Button ────────────────────────────────────────────── */
function Button({ variant = "primary", size, icon, iconRight, children, ...rest }) {
  const cls = ["btn", `btn-${variant}`, size && `btn-${size}`].filter(Boolean).join(" ");
  return (
    <button className={cls} {...rest}>
      {icon ? <Icon name={icon} /> : null}
      {children}
      {iconRight ? <Icon name={iconRight} /> : null}
    </button>
  );
}

/* ── Badge ─────────────────────────────────────────────── */
function Badge({ tone = "green", dot, children, style }) {
  return (
    <span className={`badge badge-${tone}`} style={style}>
      {dot ? <span className="badge-dot" /> : null}
      {children}
    </span>
  );
}

/* ── Card ──────────────────────────────────────────────── */
function Card({ dark, hover = true, children, style, ...rest }) {
  const cls = ["card", hover && "card-hover", dark && "card-dark"].filter(Boolean).join(" ");
  return <div className={cls} style={style} {...rest}>{children}</div>;
}

/* ── Eyebrow ──────────────────────────────────────────── */
function Eyebrow({ dark, children, style }) {
  return <span className={`eyebrow${dark ? " eyebrow-dark" : ""}`} style={style}>{children}</span>;
}

/* ── BrandWordmark ────────────────────────────────────── */
function BrandWordmark({ dark, size = 22 }) {
  const cls = `wm${dark ? " wm-dark" : ""}`;
  return (
    <span className={cls} style={{ fontSize: size, lineHeight: 1 }}>
      <span className="visao">Visão</span>
      <span className="e">e</span>
      <span className="foco">Foco</span>
    </span>
  );
}

/* ── Reveal — fade-up on scroll into view ─────────────── */
function Reveal({ delay = 0, as: Tag = "div", children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} data-reveal="" className={visible ? "is-visible" : ""}
         style={{ transitionDelay: `${delay}ms`, ...(rest.style || {}) }} {...rest}>
      {children}
    </Tag>
  );
}

/* ── Icon — Lucide stroke icons via inline SVG ────────── */
/* Small library — paths copied from lucide.dev (ISC license).
   stroke="currentColor", strokeWidth=1.75. */
const ICONS = {
  "target":        "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0Z",
  "check-circle":  "M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4 12 14.01l-3-3",
  "clock":         "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M12 6v6l4 2",
  "trending-up":   "M22 7 13.5 15.5 8.5 10.5 2 17 M16 7h6v6",
  "users":         "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M22 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
  "user-check":    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z M17 11l2 2 4-4",
  "map":           "M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6z M9 3v15 M15 6v15",
  "book-open":     "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",
  "arrow-right":   "M5 12h14 M12 5l7 7-7 7",
  "calendar":      "M3 4h18v18H3z M3 10h18 M8 2v4 M16 2v4",
  "award":         "M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z M8.21 13.89 7 23l5-3 5 3-1.21-9.12",
  "zap":           "M13 2 3 14h9l-1 8 10-12h-9l1-8z",
  "message-circle":"M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z",
  "lock":          "M5 11h14v10H5z M8 11V7a4 4 0 0 1 8 0v4",
  "play-circle":   "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z M10 8l6 4-6 4V8z",
  "menu":          "M3 6h18 M3 12h18 M3 18h18",
  "x":             "M18 6 6 18 M6 6l12 12",
  "chevron-down":  "M6 9l6 6 6-6",
  "star":          "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z",
};
function Icon({ name, size = 18, color = "currentColor", strokeWidth = 1.75, style }) {
  const d = ICONS[name];
  if (!d) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}
         strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"
         style={style} aria-hidden="true">
      {d.split(" M").map((path, i) => (
        <path key={i} d={i === 0 ? path : "M" + path} />
      ))}
    </svg>
  );
}

Object.assign(window, { Button, Badge, Card, Eyebrow, BrandWordmark, Reveal, Icon });
