import React from "react";
import { FaRobot, FaGamepad, FaCode, FaBullhorn, FaShieldAlt, FaCogs, FaBrain, FaChartLine, FaMicrochip, FaMobileAlt, FaDatabase, FaLink, FaFileAlt, FaPalette, FaBook } from "react-icons/fa";

export const ICONS = { robot: FaRobot, game: FaGamepad, code: FaCode, megaphone: FaBullhorn, shield: FaShieldAlt, cogs: FaCogs, brain: FaBrain, chart: FaChartLine, chip: FaMicrochip, mobile: FaMobileAlt, database: FaDatabase, link: FaLink, file: FaFileAlt, palette: FaPalette, book: FaBook };
export const ICON_KEYS = Object.keys(ICONS);

const PALETTES = [["#ffa500", "#7c3aed"], ["#22d3ee", "#2563eb"], ["#f472b6", "#7c3aed"], ["#34d399", "#0e7490"], ["#fb923c", "#be123c"], ["#a78bfa", "#0ea5e9"]];
const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };

/**
 * Illustration used when a course has no picture of its own (set one in the admin panel).
 * Decorative, so it is hidden from screen readers; the page puts the course name in its text.
 */
export function CourseArt({ slug = "x", icon = "book", kids = false, className = "" }) {
  const [a, b] = PALETTES[hash(slug) % PALETTES.length];
  const I = ICONS[icon] || FaBook;
  const id = "ca" + hash(slug);
  const mono = { fontFamily: "ui-monospace,Menlo,monospace", fontWeight: 700 };
  return (
    <svg className={className} viewBox="0 0 480 360" preserveAspectRatio="xMidYMid slice" role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id + "g"} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0d0d1c" /><stop offset="1" stopColor="#15112b" /></linearGradient>
        <radialGradient id={id + "r"} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor={a} stopOpacity=".55" /><stop offset="1" stopColor={a} stopOpacity="0" /></radialGradient>
        <radialGradient id={id + "s"} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor={b} stopOpacity=".5" /><stop offset="1" stopColor={b} stopOpacity="0" /></radialGradient>
        <pattern id={id + "p"} width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#fff" opacity=".12" /></pattern>
      </defs>
      <rect width="480" height="360" fill={`url(#${id}g)`} />
      <rect width="480" height="360" fill={`url(#${id}p)`} />
      <circle cx="140" cy="90" r="190" fill={`url(#${id}s)`} />
      <circle cx="350" cy="280" r="210" fill={`url(#${id}r)`} />
      <circle cx="240" cy="180" r="118" fill="none" stroke="#fff" strokeOpacity=".1" strokeDasharray="3 9" />
      <circle cx="240" cy="180" r="158" fill="none" stroke={a} strokeOpacity=".22" />
      <rect x="160" y="100" width="160" height="160" rx="38" fill="#0b0b16" stroke={a} strokeOpacity=".7" strokeWidth="2" />
      <rect x="160" y="100" width="160" height="160" rx="38" fill={a} fillOpacity=".08" />
      <g transform="translate(200 140)" fill={a} color={a}><I size={80} color={a} /></g>
      {kids ? (
        <g>
          <circle cx="78" cy="74" r="16" fill={a} opacity=".9" />
          <polygon points="404,60 424,96 384,96" fill={b} opacity=".95" />
          <rect x="392" y="258" width="34" height="34" rx="8" fill={a} opacity=".85" transform="rotate(14 409 275)" />
          <path d="M70 276l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="#fff" opacity=".85" />
        </g>
      ) : (
        <g>
          <rect x="52" y="62" width="96" height="40" rx="10" fill="#fff" fillOpacity=".06" stroke="#fff" strokeOpacity=".14" />
          <text x="68" y="88" fill={a} fontSize="18" {...mono}>{"</>"}</text>
          <rect x="350" y="54" width="82" height="40" rx="10" fill="#fff" fillOpacity=".06" stroke="#fff" strokeOpacity=".14" />
          <text x="366" y="80" fill="#fff" fillOpacity=".8" fontSize="18" {...mono}>{"{ }"}</text>
          <rect x="54" y="262" width="82" height="40" rx="10" fill="#fff" fillOpacity=".06" stroke="#fff" strokeOpacity=".14" />
          <text x="70" y="288" fill="#fff" fillOpacity=".8" fontSize="18" {...mono}>01</text>
          <rect x="344" y="256" width="96" height="40" rx="10" fill="#fff" fillOpacity=".06" stroke="#fff" strokeOpacity=".14" />
          <text x="360" y="282" fill={a} fontSize="18" {...mono}>{"=>"}</text>
        </g>
      )}
    </svg>
  );
}

/** Cover picture of a course: the uploaded image if there is one, else the generated illustration. */
export function CourseCover({ c, eager = false, className = "" }) {
  if (c.image) {
    return <img className={className} src={c.image} alt={`${c.name} course at CodeBuild Academy`} loading={eager ? "eager" : "lazy"} decoding="async" fetchpriority={eager ? "high" : undefined} width="960" height="720" />;
  }
  return <CourseArt className={className} slug={c.slug} icon={c.icon} kids={c.audience === "kids"} />;
}

/** YouTube id from a watch / share / embed link, or "". */
export const youtubeId = (u = "") => { const m = String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/); return m ? m[1] : ""; };
