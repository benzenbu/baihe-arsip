// Static-site replacement for "grok/canvas". Alias "grok/canvas" to this file.
import { Children, useEffect, type CSSProperties, type ReactNode } from "react";

export { Fragment, useCallback, useEffect, useMemo, useReducer, useRef, useState } from "react";
export type { ChangeEvent, CSSProperties, FocusEvent, FormEvent, KeyboardEvent, MouseEvent,
  PointerEvent, ReactNode, RefObject, SyntheticEvent } from "react";

// Optional fallback. Exported sources already contain relative paths such as "../assets/<hash>.webp".
export const assetMap: Record<string, string> = {};
export function resolveImage(src: string): string {
  return src.startsWith("asset:") ? (assetMap[src] ?? src) : src;
}

const border = "1px solid #d8d4cc";
const muted: CSSProperties = { color: "#5f6368", fontSize: 14 };
const card: CSSProperties = { border, borderRadius: 8, padding: 12, background: "#fff" };

export function Page({ title, summary, width = "wide", children }: {
  title: string; summary?: string; width?: "column" | "wide" | "full";
  sources?: readonly string[]; lang?: string; children?: ReactNode;
}) {
  useEffect(() => { document.title = title; }, [title]);
  // Most pages draw their own banner. Show the kit header only for kit-based pages.
  let kitHeader = false;
  Children.forEach(children, (child: any) => {
    if (child && child.type === Section) kitHeader = true;
  });
  const inner = (
    <div className="canvas-page" style={{
      maxWidth: width === "column" ? 760 : width === "full" ? undefined : 1280,
      margin: "0 auto",
    }}>
      {kitHeader && (
        <header style={{ padding: "20px 16px 0" }}>
          <h1 style={{ margin: "0 0 8px" }}>{title}</h1>
          {summary && <p style={{ margin: 0, ...muted }}>{summary}</p>}
        </header>
      )}
      {children}
    </div>
  );
  return kitHeader
    ? <div style={{ fontFamily: "system-ui, sans-serif", color: "#222", background: "#fff", lineHeight: 1.55 }}>{inner}</div>
    : inner;
}

export function Image({ src, alt, caption, fit = "contain", width, height, ratio }: {
  src: string; alt: string; caption?: string; fit?: "contain" | "cover";
  width?: number | string; height?: number; ratio?: number | string;
}) {
  // Comic cropping looks up the actual <img> by its exact alt text ("arsip-sheet:...").
  // Those hidden images are off-screen, so load them eagerly.
  const hiddenSheet = alt.startsWith("arsip-sheet:");
  const aspect = typeof ratio === "string" && ratio.includes("/")
    ? Number(ratio.split("/")[0]) / Number(ratio.split("/")[1])
    : ratio;
  const img = (
    <img
      src={resolveImage(src)}
      alt={alt}
      loading={hiddenSheet ? "eager" : "lazy"}
      decoding="async"
      style={{
        display: "block",
        width: width ?? "100%",
        maxWidth: "100%",
        height: height ?? "auto",
        objectFit: fit,
        aspectRatio: aspect as CSSProperties["aspectRatio"],
      }}
    />
  );
  if (!caption) return img;
  return <figure style={{ margin: 0 }}>{img}<figcaption style={muted}>{caption}</figcaption></figure>;
}

export function Section({ heading, id, caption, actions, collapsible, children }: {
  heading?: string; id?: string; caption?: string; actions?: ReactNode;
  collapsible?: boolean; defaultOpen?: boolean; children?: ReactNode;
}) {
  const style: CSSProperties = { padding: "14px 16px" };
  if (collapsible) {
    // User preference: every shelf starts closed.
    return (
      <details id={id} style={{ ...style, borderBottom: border }}>
        <summary style={{ cursor: "pointer" }}><span style={{ fontSize: 19, fontWeight: 600 }}>{heading}</span>
          {caption && <span style={{ ...muted, display: "block" }}>{caption}</span>}
        </summary>
        {actions}
        <div style={{ paddingTop: 12 }}>{children}</div>
      </details>
    );
  }
  return (
    <section id={id} style={style}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
        {heading && <h2 style={{ fontSize: 21, margin: 0 }}>{heading}</h2>}
        {actions}
      </div>
      {caption && <div style={{ ...muted, marginTop: 4 }}>{caption}</div>}
      <div style={{ marginTop: 12 }}>{children}</div>
    </section>
  );
}

export function Text({ children }: { children?: ReactNode }) {
  return <p style={{ margin: "0 0 12px" }}>{children}</p>;
}

export function LinkCards({ links, numbered }: {
  links: readonly { title: string; site?: string; date?: string; href: string; mark?: string }[];
  numbered?: boolean;
}) {
  if (!links.length) return null;
  return (
    <div style={{ border, borderRadius: 8, overflow: "hidden", background: "#fff" }}>
      {links.map((l, i) => {
        const external = /^https?:\/\//i.test(l.href);
        return (
          <a key={i} href={l.href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            style={{ display: "block", padding: "10px 14px", borderTop: i ? border : undefined, color: "#174e59", textDecoration: "none" }}>
            <div style={{ fontWeight: 600 }}>{numbered ? (i + 1) + ". " : ""}{l.title}</div>
            {(l.site || l.date) && <div style={muted}>{[l.site, l.date].filter(Boolean).join(" · ")}</div>}
          </a>
        );
      })}
    </div>
  );
}

export function Grid({ columns = 2, children }: {
  columns?: number; joined?: boolean; plain?: boolean; children?: ReactNode;
}) {
  const min = columns > 2 ? 200 : 300;
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, " + min + "px), 1fr))", gap: 16, margin: "12px 0" }}>
      {Children.map(children, c => <div style={{ minWidth: 0 }}>{c}</div>)}
    </div>
  );
}

export function Metrics({ metrics }: { metrics: readonly { value: number | string; label: string; detail?: string; tone?: string }[] }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: 10 }}>
      {metrics.map((m, i) => (
        <div key={i} style={card}>
          <div style={muted}>{m.label}</div>
          <div style={{ fontSize: 23, fontWeight: 700 }}>{m.value}</div>
          {m.detail && <div style={muted}>{m.detail}</div>}
        </div>
      ))}
    </div>
  );
}

type Opt<T extends string> = T | { value: T; label: string; count?: number };
function opt<T extends string>(o: Opt<T>): { value: T; label: string; count?: number } {
  return typeof o === "string" ? { value: o, label: o } : o;
}

export function Segmented<T extends string = string>({ options, value, onChange }: {
  options: readonly Opt<T>[]; value: T; onChange: (value: T) => void;
}) {
  return (
    <div role="group" style={{ display: "inline-flex", flexWrap: "wrap", gap: 4 }}>
      {options.map(o => opt(o)).map(o => (
        <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}
          style={{ border, borderRadius: 6, padding: "6px 10px", cursor: "pointer",
            background: o.value === value ? "#174e59" : "#fff", color: o.value === value ? "#fff" : "#222" }}>
          {o.label}{o.count !== undefined ? " (" + o.count + ")" : ""}
        </button>
      ))}
    </div>
  );
}

export function Select<T extends string = string>({ label, options, value, onChange, placeholder, disabled, autoComplete, name }: {
  label?: string; options: readonly Opt<T>[]; value: T; onChange: (value: T) => void;
  placeholder?: string; disabled?: boolean; autoComplete?: string; name?: string;
}) {
  return (
    <label style={{ display: "block", margin: "12px 0" }}>
      {label && <span style={{ marginRight: 8 }}>{label}</span>}
      <select value={value} onChange={e => onChange(e.target.value as T)} disabled={disabled}
        autoComplete={autoComplete} name={name} style={{ padding: 6, maxWidth: "100%" }}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map(o => opt(o)).map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

export function Bars({ bars, emphasis }: {
  bars: readonly { label: string; value: number; display: string; meta?: string }[];
  emphasis?: number | "none";
}) {
  const max = Math.max(1, ...bars.map(b => Math.abs(b.value)));
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {bars.map((b, i) => (
        <div key={i}>
          <div style={{ display: "flex", justifyContent: "space-between", gap: 8, fontSize: 14, fontWeight: emphasis === i ? 700 : 400 }}>
            <span>{b.label}</span><span>{b.display}</span>
          </div>
          <div style={{ background: "#eeece6", height: 9, borderRadius: 4 }}>
            <div style={{ width: (Math.abs(b.value) / max * 100) + "%", background: b.value < 0 ? "#b45309" : "#2f6f78", height: "100%", borderRadius: 4 }} />
          </div>
          {b.meta && <div style={muted}>{b.meta}</div>}
        </div>
      ))}
    </div>
  );
}

export function Table({ columns, rows, emphasis, align }: {
  columns: readonly string[];
  rows: readonly (readonly (string | { text: string; tone?: string } | ReactNode)[])[];
  emphasis?: number; align?: readonly ("auto" | "start" | "end")[];
}) {
  return (
    <div style={{ overflowX: "auto", margin: "12px 0" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr>{columns.map((c, i) => (
          <th key={i} style={{ textAlign: align?.[i] === "end" ? "right" : "left", borderBottom: border, padding: 8 }}>{c}</th>
        ))}</tr></thead>
        <tbody>{rows.map((r, i) => (
          <tr key={i} style={{ background: emphasis === i ? "#fff3cd" : undefined, fontWeight: emphasis === i ? 600 : undefined }}>
            {r.map((c, k) => {
              const value: any = c && typeof c === "object" && !Array.isArray(c) && "text" in (c as any) ? (c as any).text : c;
              return <td key={k} style={{ textAlign: align?.[k] === "end" ? "right" : "left", borderBottom: border, padding: 8 }}>{value}</td>;
            })}
          </tr>
        ))}</tbody>
      </table>
    </div>
  );
}

export function Rows({ rows }: {
  rows: readonly { lead?: string; title: string; detail?: string; meta?: string;
    status?: { label: string; tone?: string }; href?: string; image?: string; alt?: string }[];
}) {
  return (
    <div style={{ border, borderRadius: 8, margin: "12px 0" }}>
      {rows.map((r, i) => (
        <div key={i} style={{ padding: 12, borderTop: i ? border : undefined }}>
          {r.lead && <div style={muted}>{r.lead}</div>}
          {r.image && <Image src={r.image} alt={r.alt ?? r.title} />}
          <div style={{ fontWeight: 600 }}>{r.href ? <a href={r.href}>{r.title}</a> : r.title}</div>
          {r.detail && <div>{r.detail}</div>}
          {(r.meta || r.status) && <div style={muted}>{[r.meta, r.status?.label].filter(Boolean).join(" · ")}</div>}
        </div>
      ))}
    </div>
  );
}

export function Quote({ children, cite }: { children?: ReactNode; cite?: string }) {
  return (
    <blockquote style={{ margin: "12px 0", padding: "8px 16px", borderLeft: "3px solid #2f6f78" }}>
      {children}
      {cite && <footer style={muted}>{cite}</footer>}
    </blockquote>
  );
}

export function Callout({ lead, tone, children }: { lead?: string; tone?: string; children?: ReactNode }) {
  return <div data-tone={tone} style={{ ...card, background: "#f6f4ee", margin: "12px 0" }}>
    {lead && <strong>{lead} </strong>}{children}
  </div>;
}
