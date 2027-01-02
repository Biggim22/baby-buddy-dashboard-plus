// Decorative category markers; the adjacent translated text supplies the label.
const paths = {
  bath: <><path d="M3 12h18l-2 7H5l-2-7ZM5 19v2m14-2v2M5 12V5a3 3 0 0 1 6 0"/><path d="M8 5h6"/></>,
  full_wash: <><path d="M5 4h14v16H5zM5 8h14"/><path d="M12 10s-3 3-3 5a3 3 0 0 0 6 0c0-2-3-5-3-5Z"/></>,
  quick_wash: <><path d="M5 10h14l2 9H3l2-9ZM8 10V7a4 4 0 0 1 8 0v3"/><path d="M8 14h8"/></>,
  ear_care: <><path d="M5 9a7 7 0 0 1 14 0c0 5-5 5-5 9a4 4 0 0 1-8 0"/><path d="M9 10a3 3 0 1 1 5 2l-2 2"/></>,
  nail_care: <><circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="m8 15 11-12M16 15 5 3"/></>,
  skin_care: <><path d="M8 7h8l2 14H6L8 7ZM10 7V3h4v4M9 12h6"/></>,
  caraway_oil: <><path d="M9 7h6l3 6v8H6v-8l3-6ZM9 3h6v4H9z"/><path d="M12 12s-2 2-2 3a2 2 0 0 0 4 0c0-1-2-3-2-3Z"/></>,
  caraway_suppository: <><path d="M8 20V9a4 4 0 0 1 8 0v11H8Z"/><path d="M8 14h8"/></>,
  custom: <path d="M12 21S2 15 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8c0 7-10 13-10 13Z"/>,
};
export default function CareIcon({ type }) {
  const color = { bath:"#06b6d4", full_wash:"#06b6d4", quick_wash:"#06b6d4", ear_care:"#06b6d4", nail_care:"#8b5cf6", skin_care:"#ec4899", caraway_oil:"#f59e0b" }[type] || "#06b6d4";
  return <span aria-hidden="true" className="care-icon" style={{ "--care-color":color }}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[type] || paths.custom}</svg>
  </span>;
}
