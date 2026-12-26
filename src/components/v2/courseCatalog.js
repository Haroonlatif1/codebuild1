import { useEffect, useState } from "react";
import { priceOf } from "./courses";
import { supabase } from "../supabase/SupabaseClient";
import { KIDS_OFFER } from "../../config/siteConfig";

// One list of every course, used by the navbar mega menu, the /courses/... pages and the sitemap.
// `label` is the exact name used in courses.js (COURSE_GROUPS / COURSE_PRICES), so fees stay in one place.
// Courses with label: null are new and have no fee yet, so their page says "Fee on WhatsApp".
// CONFIRM / EDIT: every `desc`, `learn` and `duration` marked "draft" was written from the course name, not from your syllabus.

export const KIDS_AGES = "Ages 6–16";

export const KIDS_COURSES = [
  { slug: "ai-for-kids", name: "AI for Kids", label: "AI for kids", icon: "robot", enroll: "/ai-kids-enroll", tag: "7-day offer",
    blurb: "AI bots, AI storybooks, AI videos and prompt engineering",
    desc: "A 7-day hands-on course where kids build AI bots, create AI storybooks and AI videos, and learn prompt engineering, with a certificate at the end.",
    learn: ["AI bot development", "AI storybooks", "AI video creation", "Prompt engineering"], duration: "7 days" },
  { slug: "ai-for-kids-level-2", name: "AI for Kids – Level 2", label: null, icon: "robot", tag: "New",
    blurb: "The next step after AI for Kids",
    desc: "Level 2 builds on the first AI for Kids course with bigger projects and deeper use of AI tools. (draft)",
    learn: ["Larger AI projects", "Smarter prompting", "Creative AI tools", "Presenting a finished project"], duration: null },
  { slug: "ai-for-kids-level-3", name: "AI for Kids – Level 3", label: null, icon: "robot", tag: "New",
    blurb: "Advanced AI projects for confident young learners",
    desc: "Level 3 is for kids who have finished Level 2 and want to build more advanced AI projects. (draft)",
    learn: ["Advanced AI projects", "Combining several AI tools", "Problem solving with AI", "Portfolio project"], duration: null },
  { slug: "game-development-for-kids", name: "Game Development for Kids", label: null, icon: "game", tag: "New",
    blurb: "Design and build simple games step by step",
    desc: "Kids learn how games work and build their own simple games with beginner-friendly tools. (draft)",
    learn: ["Game ideas and design", "Characters and levels", "Basic logic", "Publishing a game"], duration: null },
  { slug: "web-development-for-kids", name: "Web Development for Kids", label: null, icon: "code", tag: "New",
    blurb: "HTML, CSS and first websites for young coders",
    desc: "Kids build their first web pages and learn the basics of HTML, CSS and how websites work. (draft)",
    learn: ["HTML basics", "CSS styling", "Building a personal page", "How the web works"], duration: null },
  { slug: "digital-marketing-for-kids", name: "Digital Marketing for Kids", label: null, icon: "megaphone", tag: "New",
    blurb: "Creative content, social media and online safety",
    desc: "Kids learn how to create content and promote ideas online, with safe and responsible internet habits. (draft)",
    learn: ["Content creation", "Social media basics", "Simple branding", "Staying safe online"], duration: null },
  { slug: "ethical-hacking-for-kids", name: "Ethical Hacking for Kids", label: null, icon: "shield", tag: "New",
    blurb: "Cyber safety and ethical hacking basics",
    desc: "A beginner introduction to cyber safety: how passwords, networks and websites are protected, and why ethical hackers help. (draft)",
    learn: ["Strong passwords", "How hackers think, ethically", "Spotting scams", "Safe online habits"], duration: null },
];

// Adult courses, grouped for the menu. Every course that was already in COURSE_GROUPS is here.
export const ADULT_GROUPS = [
  { group: "AI & Automation", courses: [
    { slug: "ai-for-adults", name: "AI for Adults", label: null, icon: "robot", tag: "New",
      desc: "Practical AI skills for work and study: using AI tools, writing better prompts and applying AI to everyday tasks. (draft)",
      learn: ["AI tools for work", "Prompt writing", "Automating routine tasks", "Responsible AI use"], duration: null },
    { slug: "ai-automation", name: "AI Automation", label: null, icon: "cogs", tag: "New",
      desc: "Learn to connect apps and AI tools so repetitive work runs by itself. (draft)",
      learn: ["Workflow automation", "AI in workflows", "APIs and webhooks", "Real automation projects"], duration: null },
    { slug: "ai-prompt-engineering", name: "AI Prompt Engineering", label: "AI Prompt Engineering", icon: "brain", tag: "New",
      desc: "Write prompts that get reliable, useful answers from modern AI models. (draft)",
      learn: ["Prompt structure", "Role and context", "Iterating on results", "Prompts for work tasks"], duration: null },
    { slug: "ai-for-business", name: "AI for Business", label: "AI for Business", icon: "chart", tag: "",
      desc: "Use AI to save time and grow a business: content, customer support, analysis and planning. (draft)",
      learn: ["AI for marketing and sales", "Customer support with AI", "Business analysis", "Choosing AI tools"], duration: null },
    { slug: "machine-learning", name: "Machine Learning from Scratch", label: "Machine Learning from Scratch", icon: "brain", tag: "",
      desc: "Master ML algorithms, model training, evaluation, and production deployment pipelines.",
      learn: ["TensorFlow", "PyTorch", "Scikit-learn", "MLOps"], duration: "5 months" },
    { slug: "robotics-and-automation", name: "Robotics & Automation", label: "Robotics & Automation", icon: "chip", tag: "New",
      desc: "Embedded systems, IoT, and robotic automation with real hardware and software labs.",
      learn: ["Arduino", "ROS", "Python", "CAD"], duration: "6 months" },
    { slug: "internet-of-things-iot", name: "Internet of Things (IoT)", label: "Internet of Things (IoT)", icon: "chip", tag: "New",
      desc: "Connect sensors and devices to the internet and build smart systems. (draft)",
      learn: ["Sensors and boards", "Connecting devices", "Data from devices", "A working IoT project"], duration: null },
  ] },
  { group: "Web & App Development", courses: [
    { slug: "full-stack-web-development", name: "Full Stack Web Development", label: "Full Stack Web Development", icon: "code", tag: "Popular",
      desc: "Build complete web apps, frontend to backend, with modern frameworks and real deployments.",
      learn: ["HTML/CSS", "React", "Node.js", "MongoDB"], duration: "6 months" },
    { slug: "frontend-web-development-react", name: "Frontend Web Dev with React", label: "Frontend Web Dev with React", icon: "code", tag: "",
      desc: "Build dynamic, responsive user interfaces with React, Redux, and modern JavaScript (ES6+).",
      learn: ["React", "Redux", "Tailwind", "TypeScript"], duration: "3 months" },
    { slug: "full-stack-web-development-with-ai", name: "Full Stack Web Dev with AI", label: "Full Stack Web Dev with Artificial Intelligence", icon: "robot", tag: "Hot",
      desc: "Combine full-stack engineering with real AI and ML integrations and LLM-powered features.",
      learn: ["React", "Python", "OpenAI", "FastAPI"], duration: "6 months" },
    { slug: "javascript-programming", name: "JavaScript Programming", label: "JavaScript Programming from Zero to Hero", icon: "code", tag: "",
      desc: "Learn JavaScript from the basics to modern ES6+ and build interactive projects. (draft)",
      learn: ["JavaScript fundamentals", "DOM and events", "ES6+", "Async code and APIs"], duration: null },
    { slug: "android-app-development", name: "Android App Development", label: "Android App Development", icon: "mobile", tag: "",
      desc: "Build professional Android and iOS apps with modern cross-platform development tools.",
      learn: ["Flutter", "Dart", "Firebase", "REST APIs"], duration: "6 months" },
    { slug: "ios-app-development", name: "iOS App Development", label: "iOS App Development", icon: "mobile", tag: "",
      desc: "Design and build apps for iPhone and iPad. (draft)",
      learn: ["App structure", "Screens and navigation", "Working with data", "Publishing basics"], duration: null },
  ] },
  { group: "Programming & Data", courses: [
    { slug: "python-programming", name: "Python Programming", label: "Python Programming from Zero to Hero", icon: "code", tag: "Popular",
      desc: "Zero to hero: become a Python expert through 50+ real hands-on projects.",
      learn: ["Python", "OOP", "APIs", "Automation"], duration: "2 months" },
    { slug: "data-analysis-with-python", name: "Data Analysis with Python", label: "Data Analysis with Python", icon: "database", tag: "Hot",
      desc: "Use Python for data analysis, visualization, and predictive machine learning models.",
      learn: ["Pandas", "NumPy", "Matplotlib", "Scikit-learn"], duration: "6 months" },
    { slug: "cpp-programming", name: "C++ Programming", label: "C++ Programming from Zero to Hero", icon: "code", tag: "",
      desc: "Learn C++ from the basics, with problem solving and object-oriented programming. (draft)",
      learn: ["C++ basics", "Object-oriented programming", "Memory and pointers", "Problem solving"], duration: null },
    { slug: "data-structures-and-algorithms", name: "Data Structures & Algorithms", label: "Data Structures & Algorithms", icon: "database", tag: "",
      desc: "Understand the data structures and algorithms behind efficient programs and coding interviews. (draft)",
      learn: ["Arrays and lists", "Trees and graphs", "Sorting and searching", "Interview practice"], duration: null },
  ] },
  { group: "Security, Games & Blockchain", courses: [
    { slug: "ethical-hacking-cyber-security", name: "Ethical Hacking & Cyber Security", label: "Ethical Hacking & Cyber Security", icon: "shield", tag: "",
      desc: "Protect systems and networks from real-world threats using offensive and defensive techniques.",
      learn: ["Kali Linux", "Metasploit", "Wireshark", "OSINT"], duration: "6 months" },
    { slug: "blockchain-development", name: "Blockchain Development", label: "Blockchain Development", icon: "link", tag: "New",
      desc: "Build smart contracts and decentralized apps on Ethereum and modern blockchain networks.",
      learn: ["Solidity", "Web3.js", "Hardhat", "IPFS"], duration: "4 months" },
    { slug: "game-development", name: "Game Development", label: null, icon: "game", tag: "New",
      desc: "Learn to design and build 2D and 3D games with a modern game engine. (draft)",
      learn: ["Game design", "Game engine basics", "Characters and physics", "Publishing a game"], duration: null },
  ] },
  { group: "Business, Marketing & Office", courses: [
    { slug: "digital-marketing", name: "Digital Marketing", label: "Digital Marketing", icon: "megaphone", tag: "",
      desc: "Plan and run online marketing: social media, search, content and ads. (draft)",
      learn: ["Social media marketing", "SEO basics", "Content and email", "Running ads"], duration: null },
    { slug: "business-development", name: "Business Development", label: "Business Development", icon: "chart", tag: "",
      desc: "Strategic thinking and practical tools to scale any business in competitive markets.",
      learn: ["Strategy", "Marketing", "Finance", "Sales"], duration: "3 months" },
    { slug: "microsoft-office", name: "Microsoft Office", label: "MS Office", icon: "file", tag: "",
      desc: "Master Excel, Word, PowerPoint and more for peak productivity in any workplace.",
      learn: ["Excel", "Word", "PowerPoint", "Access"], duration: "3 months" },
    { slug: "graphic-design-adobe", name: "Graphic Design with Adobe", label: "Graphic Design with Adobe", icon: "palette", tag: "",
      desc: "Create logos, social media graphics and layouts with Adobe design tools. (draft)",
      learn: ["Design basics", "Photoshop", "Illustrator", "Brand and layout"], duration: null },
  ] },
];

export const ALL = [
  ...KIDS_COURSES.map((c) => ({ ...c, audience: "kids", group: "Kids Courses" })),
  ...ADULT_GROUPS.flatMap((g) => g.courses.map((c) => ({ ...c, audience: "adults", group: g.group }))),
];

export const bySlug = (s) => ALL.find((c) => c.slug === s);
export const courseHref = (c) => `/courses/${c.slug}`;

/** Fee for a course: { original, price, off } or null. AI for Kids uses the live offer from siteConfig; the others use courses.js. */
export const feeOf = (c) => {
  if (c.fee && c.fee.price) return c.fee;   // set from the admin panel
  if (c.slug === "ai-for-kids" && KIDS_OFFER && KIDS_OFFER.price) {
    const o = KIDS_OFFER.originalPrice > KIDS_OFFER.price ? KIDS_OFFER.originalPrice : null;
    return { original: o, price: KIDS_OFFER.price, off: o ? Math.round(((o - KIDS_OFFER.price) / o) * 100) : 0 };
  }
  return c.label ? priceOf(c.label) : null;
};
export const hubHref = (aud) => `/courses/${aud}`;

/* ───────────────────────── Editable from the admin panel ─────────────────────────
 * The lists above are the defaults. Rows in the Supabase table `course_overrides`
 * (see course_overrides.sql) replace fields of a default course, hide it, or add a
 * new course. useCatalog() returns the merged lists; until the table has loaded
 * (or if it does not exist) the defaults are used, so the site never breaks.
 */
const has = (v) => v !== null && v !== undefined && v !== "";

/** Wording of the navbar menu. Each one can be changed in the admin panel (Menu layout). */
export const MENU_DEFAULTS = {
  coursesLabel: "Courses",
  kidsTitle: "Kids Courses", kidsSub: KIDS_AGES, kidsIntro: "Fun, hands-on AI and tech courses for young learners.",
  adultsTitle: "Adult Courses", adultsSub: "Ages 16 and above", adultsIntro: "Career-focused courses in AI, web, programming, security and business.",
  allLabel: "View all courses with fees and details", helpLabel: "Not sure which course? Ask us on WhatsApp",
};

const byOrd = (a, b) => a.ord - b.ord;
/** Group a list of adult courses: [{ key, name, courses }] in the saved group order. */
export function groupCourses(list, order = []) {
  const groups = [];
  [...list].sort(byOrd).forEach((c) => {
    let g = groups.find((x) => x.key === c.groupKey);
    if (!g) groups.push((g = { key: c.groupKey, name: c.group, courses: [] }));
    g.courses.push(c);
  });
  const rank = (g) => { const i = order.indexOf(g.key); return i < 0 ? 1000 + groups.indexOf(g) : i; };
  return groups.sort((a, b) => rank(a) - rank(b));
}

export function mergeCatalog(rows = [], menu = {}) {
  const byRow = new Map(rows.map((r) => [r.slug, r]));
  const names = menu.groupNames || {}, order = Array.isArray(menu.groupOrder) ? menu.groupOrder : [];
  const settings = { ...MENU_DEFAULTS };
  Object.entries(menu.settings || {}).forEach(([k, v]) => { if (has(v) && k in MENU_DEFAULTS) settings[k] = v; });

  const apply = (c, aud, group, idx) => {
    const r = byRow.get(c.slug);
    const key = aud === "adults" && r && has(r.grp) ? r.grp : group;
    const base = { ...c, audience: aud, groupKey: key, group: aud === "adults" ? names[key] || key : group, ord: r && r.sort_order !== null && r.sort_order !== undefined ? Number(r.sort_order) : idx * 10, inMenu: !r || r.in_menu !== false };
    if (!r) return base;
    return {
      ...base,
      name: has(r.name) ? r.name : c.name,
      menuName: has(r.menu_label) ? r.menu_label : "",
      blurb: has(r.blurb) ? r.blurb : c.blurb,
      desc: has(r.description) ? r.description : c.desc,
      duration: has(r.duration) ? r.duration : c.duration,
      tag: r.tag === null || r.tag === undefined ? c.tag : r.tag,
      learn: Array.isArray(r.learn) && r.learn.length ? r.learn : c.learn,
      fee: r.fee_price ? { price: Number(r.fee_price), original: r.fee_original > r.fee_price ? Number(r.fee_original) : null, off: r.fee_original > r.fee_price ? Math.round(((r.fee_original - r.fee_price) / r.fee_original) * 100) : 0 } : null,
      faq: Array.isArray(r.faq) ? r.faq.filter((x) => x && x.q && x.a) : [],
      icon: has(r.icon) ? r.icon : c.icon,
      image: r.image || "", gallery: Array.isArray(r.gallery) ? r.gallery.filter(Boolean) : [], video: r.video || "",
      seoTitle: r.seo_title || "", seoDesc: r.seo_description || "",
      hidden: !!r.hidden, edited: true,
    };
  };
  const everything = [
    ...KIDS_COURSES.map((c, i) => apply(c, "kids", "Kids Courses", i)),
    ...ADULT_GROUPS.flatMap((g) => g.courses.map((c) => ({ c, g: g.group }))).map(({ c, g }, i) => apply(c, "adults", g, i)),
  ];
  const known = new Set(everything.map((c) => c.slug));
  rows.filter((r) => r.is_custom && !known.has(r.slug)).forEach((r, i) => {
    const aud = r.audience === "kids" ? "kids" : "adults";
    everything.push(apply({ slug: r.slug, name: r.name || r.slug, label: null, icon: "book", tag: "", blurb: "", desc: "", learn: [], duration: null, custom: true }, aud, aud === "kids" ? "Kids Courses" : (r.grp || "More Courses"), 10000 + i));
  });

  const visible = everything.filter((c) => !c.hidden);
  const kids = visible.filter((c) => c.audience === "kids").sort(byOrd);
  const adults = visible.filter((c) => c.audience === "adults");
  const groups = groupCourses(adults, order);
  const menuGroups = groupCourses(adults.filter((c) => c.inMenu), order);
  const flat = [...kids, ...groups.flatMap((g) => g.courses)];
  return {
    KIDS_COURSES: kids,
    ADULT_GROUPS: groups.map((g) => ({ group: g.name, courses: g.courses })),
    MENU_KIDS: kids.filter((c) => c.inMenu),
    MENU_GROUPS: menuGroups.map((g) => ({ group: g.name, courses: g.courses })),
    ALL: flat, everything, menu: settings, groupOrder: order, groupNames: names,
    bySlug: (slug) => visible.find((c) => c.slug === slug),
  };
}

const DEFAULTS = mergeCatalog([]);
let rowsCache = null, menuCache = {}, merged = DEFAULTS, inflight = null;
const subs = new Set();
const emit = () => subs.forEach((f) => f());

/** Fetch the admin's edits (once). Call refreshCatalog() after saving in the admin. */
export function refreshCatalog() {
  inflight = Promise.all([
    Promise.resolve(supabase.from("course_overrides").select("*")).catch(() => ({ error: true })),
    Promise.resolve(supabase.from("site_menu").select("*").eq("key", "menu")).catch(() => ({ error: true })),
  ]).then(([c, m]) => {
    rowsCache = c.error ? [] : c.data || [];
    menuCache = !m.error && m.data && m.data[0] && m.data[0].value ? m.data[0].value : {};
    merged = mergeCatalog(rowsCache, menuCache);
  }).catch(() => { rowsCache = []; menuCache = {}; merged = DEFAULTS; }).then(() => { emit(); });
  return inflight;
}

/** { KIDS_COURSES, ADULT_GROUPS, MENU_KIDS, MENU_GROUPS, ALL, menu, bySlug, ready } with admin edits applied. */
export function useCatalog() {
  const [, tick] = useState(0);
  useEffect(() => {
    const f = () => tick((n) => n + 1);
    subs.add(f);
    if (rowsCache === null && !inflight) refreshCatalog();
    return () => { subs.delete(f); };
  }, []);
  return { ...merged, ready: rowsCache !== null };
}