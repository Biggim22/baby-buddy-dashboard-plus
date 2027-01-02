import { useEffect, useState, useSyncExternalStore, useId } from "react";
import { useTranslation } from "../locales";

const defaults = { help: "info", density: "comfortable", badge: false };
const key = "bbd_device_display";
let state = defaults;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  state = { help: ["info","always","hidden"].includes(saved?.help) ? saved.help : "info",
    density: ["compact","minimal"].includes(saved?.density) ? saved.density : "comfortable", badge: saved?.badge === true };
} catch { /* unavailable storage */ }
const listeners = new Set();
const subscribe = fn => { listeners.add(fn); return () => listeners.delete(fn); };
export function useDisplay() { return useSyncExternalStore(subscribe, () => state); }
export function changeDisplay(patch) {
  state = { ...state, ...patch };
  try { localStorage.setItem(key, JSON.stringify(state)); } catch { /* session only */ }
  listeners.forEach(fn => fn());
}
export function DensityRoot() {
  const { density } = useDisplay();
  useEffect(() => { document.documentElement.dataset.density = density; }, [density]);
  return null;
}
export function DisplayOptions({ badgeOnly = false }) {
  const t = useTranslation(), prefs = useDisplay();
  if (badgeOnly) return <label className="preview-check"><input type="checkbox" checked={prefs.badge} onChange={e => changeDisplay({ badge: e.target.checked })}/>{t("ui.badge")}</label>;
  return <div className="preview-form-grid settings-two-columns">{Object.entries({ help: ["info","always","hidden"], density: ["comfortable","compact","minimal"] }).map(([field, values]) =>
    <label key={field}>{t("ui."+field)}<select value={prefs[field]} onChange={e => changeDisplay({ [field]: e.target.value })}>{values.map(v => <option key={v} value={v}>{t("ui."+v)}</option>)}</select></label>)}</div>;
}
export function Help({ children, label }) {
  const { help } = useDisplay(), t = useTranslation(), id = useId();
  const [hover, setHover] = useState(false), [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open && !hover) return;
    const dismiss = e => { if (!document.getElementById(id)?.parentElement.contains(e.target)) { setHover(false); setOpen(false); } };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open, hover, id]);
  if (help === "hidden" || !children) return null;
  if (help === "always") return <div className="form-hint help-text">{children}</div>;
  return <div className="help-wrap" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
    onKeyDown={e => { if (e.key === "Escape") { e.stopPropagation(); setOpen(false); setHover(false); } }}>
    <button type="button" className="help-toggle" aria-label={label || t("ui.info")} aria-expanded={open || hover} aria-controls={id}
      onFocus={e => { if (e.target.matches(":focus-visible")) setHover(true); }} onBlur={() => { setOpen(false); setHover(false); }}
      onClick={e => { e.stopPropagation(); setOpen(!open); setHover(false); }}>ⓘ</button>
    <div id={id} hidden={!open && !hover} className="form-hint help-text">{children}</div>
  </div>;
}


export function HelpHeading({ title, children }) {
  return <div className="contextual-help"><span>{title}</span><Help label={title}>{children}</Help></div>;
}
