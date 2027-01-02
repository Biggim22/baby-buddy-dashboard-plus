import { useEffect, useState } from "react";
import { useTranslation } from "../locales";
const original = "Baby Buddy Dashboard Plus";
export async function resolvePanel(ha) {
  if (!ha?.user?.is_admin) throw new Error("admin");
  const panels = Object.values(await ha.callWS({ type: "get_panels" }));
  const matches = panels.filter(p => p.component_name === "app" && p.config?.addon?.endsWith("_baby-buddy-dashboard-plus") && p.url_path);
  if (matches.length !== 1) throw new Error("panel");
  return matches[0];
}
export async function renamePanel(ha, path, title) {
  const panel = await resolvePanel(ha);
  if (panel.url_path !== path || (title !== null && (!title.trim() || title.length > 64))) throw new Error("invalid");
  await ha.callWS({ type: "frontend/update_panel", url_path: path, title });
  const result = await resolvePanel(ha);
  if (result.url_path !== path || (result.title || original) !== (title ?? original)) throw new Error("verification");
  return result;
}
export default function SidebarTitle() {
  const t = useTranslation();
  const [target, setTarget] = useState(null), [value, setValue] = useState(""), [status, setStatus] = useState(""), [busy, setBusy] = useState(false);
  useEffect(() => {
    let active = true;
    (async () => {
      const ha = window.top.document.querySelector("home-assistant")?.hass;
      const panel = await resolvePanel(ha);
      if (active) { setTarget({ ha, path: panel.url_path }); setValue(panel.title || original); }
    })().catch(() => { if (active) setStatus("unavailable"); });
    return () => { active = false; };
  }, []);
  const save = async title => {
    setBusy(true); setStatus("");
    try { const panel = await renamePanel(target.ha, target.path, title); setValue(panel.title || original); setStatus("saved"); }
    catch { setStatus("failed"); } finally { setBusy(false); }
  };
  return <div className="sidebar-edit">{target && <>
    <label>{t("ui.sidebar")}<input maxLength={64} disabled={busy} value={value} onChange={e => { setValue(e.target.value); setStatus(""); }} /></label>
    <button type="button" disabled={busy || !value.trim()} onClick={() => save(value.trim())}>{t("ui.rename")}</button>
    <button type="button" disabled={busy} onClick={() => save(null)}>{t("ui.reset")}</button>
  </>}{status && <p role="status">{t("ui."+status)}</p>}</div>;
}
