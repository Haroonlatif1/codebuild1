import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useSeo } from "./seo";
import { ORG, SITE_URL } from "../../config/entity";
import { orgNode, fmtDate } from "./schema";

/**
 * Shared layout for the Privacy Policy and Terms pages.
 * SEO: one h1, short plain-language summary first, a contents list with anchor links,
 * every section has an id and a real heading, visible "last updated" date, breadcrumbs,
 * and WebPage + BreadcrumbList JSON-LD.
 */
const css = `
.lg{background:#07070f;box-shadow:0 0 0 100vmax #07070f;clip-path:inset(0 -100vmax);max-width:1100px;margin:0 auto;padding:28px 16px 72px;color:rgba(255,255,255,.88);font-family:"Dosis",system-ui,sans-serif;min-height:70vh}
.lg a{color:#ffa500}
.lg-crumbs{font-size:13px;color:rgba(255,255,255,.55);margin-bottom:18px}
.lg-crumbs ol{display:flex;flex-wrap:wrap;gap:4px 8px;list-style:none;margin:0;padding:0}
.lg-crumbs li+li::before{content:"/";margin-right:8px;opacity:.5}
.lg-crumbs a{color:inherit;text-decoration:none}.lg-crumbs a:hover{color:#ffa500}
.lg-head{padding:26px 0 24px;border-bottom:1px solid rgba(255,255,255,.1);margin-bottom:26px}
.lg-kick{font-size:12px;font-weight:800;letter-spacing:.18em;text-transform:uppercase;color:#ffa500;margin:0 0 10px}
.lg h1{font-size:clamp(2rem,5vw,3.2rem);line-height:1.08;margin:0 0 12px;color:#fff;font-weight:700}
.lg-intro{font-size:clamp(1.05rem,1.8vw,1.2rem);line-height:1.6;max-width:68ch;margin:0 0 12px;color:rgba(255,255,255,.88)}
.lg-meta{font-size:13px;color:rgba(255,255,255,.55);display:flex;flex-wrap:wrap;gap:6px 18px}
.lg-key{margin:0 0 30px;padding:20px 22px;border-radius:16px;background:linear-gradient(130deg,rgba(255,165,0,.12),rgba(124,58,237,.1));border:1px solid rgba(255,165,0,.35)}
.lg-key h2{font-size:1.1rem;margin:0 0 10px;color:#fff;letter-spacing:.04em}
.lg-key ul{margin:0;padding:0;list-style:none;display:grid;gap:8px}
.lg-key li{position:relative;padding-left:24px;line-height:1.5}
.lg-key li:before{content:"";position:absolute;left:2px;top:.55em;width:10px;height:6px;border-left:2px solid #ffa500;border-bottom:2px solid #ffa500;transform:rotate(-45deg)}
.lg-grid{display:grid;grid-template-columns:250px 1fr;gap:36px;align-items:start}
@media(max-width:860px){.lg-grid{grid-template-columns:1fr;gap:18px}}
.lg-toc{position:sticky;top:96px;border:1px solid rgba(255,255,255,.1);border-radius:14px;background:rgba(255,255,255,.03);padding:14px 6px}
@media(max-width:860px){.lg-toc{position:static}}
.lg-toc summary{cursor:pointer;list-style:none;padding:4px 14px 10px;font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.6)}
.lg-toc summary::-webkit-details-marker{display:none}
.lg-toc ol{list-style:none;margin:0;padding:0;counter-reset:t}
.lg-toc li{counter-increment:t}
.lg-toc a{display:block;padding:7px 14px;border-left:2px solid transparent;color:rgba(255,255,255,.75);text-decoration:none;font-size:14px;line-height:1.35}
.lg-toc a:before{content:counter(t) ". ";color:rgba(255,255,255,.4)}
.lg-toc a:hover{color:#fff;background:rgba(255,255,255,.04)}
.lg-toc a.on{color:#ffa500;border-left-color:#ffa500;background:rgba(255,165,0,.07)}
.lg-body section{scroll-margin-top:96px;margin:0 0 34px}
.lg-body h2{font-size:clamp(1.25rem,2.4vw,1.6rem);color:#fff;margin:0 0 12px;padding-top:4px}
.lg-body h2 span{color:#ffa500;margin-right:8px}
.lg-body h3{font-size:1.05rem;color:#fff;margin:18px 0 6px}
.lg-body p,.lg-body li{line-height:1.7;font-size:1.04rem;color:rgba(255,255,255,.84)}
.lg-body p{margin:0 0 12px}
.lg-body ul{margin:0 0 12px;padding-left:22px}.lg-body li{margin-bottom:6px}
.lg-body li::marker{color:#ffa500}
.lg-tbl{width:100%;border-collapse:collapse;margin:8px 0 14px;font-size:.98rem}
.lg-tbl th,.lg-tbl td{text-align:left;padding:10px 12px;border-bottom:1px solid rgba(255,255,255,.1);vertical-align:top}
.lg-tbl th{font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.55)}
.lg-box{padding:14px 16px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);margin:0 0 14px}
.lg-contact{display:grid;gap:10px;margin:8px 0 0;padding:0;list-style:none}
.lg-contact li{padding:12px 16px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);margin:0}
.lg-more{display:flex;flex-wrap:wrap;gap:12px;margin-top:10px;padding-top:22px;border-top:1px solid rgba(255,255,255,.1)}
.lg-more a{padding:10px 18px;border-radius:8px;border:1px solid rgba(255,165,0,.5);text-decoration:none;font-weight:700;font-size:14px}
.lg-more a:hover{background:#ffa500;color:#0a0a0f}
@media print{.lg{background:#fff;color:#000;box-shadow:none}.lg *{color:#000!important}.lg-toc,.lg-more{display:none}}
`;

export default function LegalPage({ path, title, seoTitle, description, kicker, intro, updated, key_points = [], sections, other }) {
  const location = useLocation();
  const [active, setActive] = useState(sections[0].id);

  useSeo({
    title: seoTitle, description, path,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        orgNode(),
        { "@type": "WebPage", "@id": SITE_URL + path + "#webpage", url: SITE_URL + path, name: title, description, inLanguage: "en",
          dateModified: updated, publisher: { "@id": SITE_URL + "/#organization" },
          breadcrumb: { "@id": SITE_URL + path + "#breadcrumb" } },
        { "@type": "BreadcrumbList", "@id": SITE_URL + path + "#breadcrumb", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL + "/" },
          { "@type": "ListItem", position: 2, name: title, item: SITE_URL + path } ] },
      ],
    },
  });

  // open at the section named in the link (/privacy-policy#cookies)
  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) setTimeout(() => el.scrollIntoView({ block: "start" }), 60);
  }, [location.hash]);

  // highlight the section being read
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }); }, { rootMargin: "-90px 0px -65% 0px" });
    sections.forEach((s) => { const el = document.getElementById(s.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [sections]);

  return (
    <main className="lg">
      <style>{css}</style>
      <nav className="lg-crumbs" aria-label="Breadcrumb"><ol><li><Link to="/">Home</Link></li><li><span aria-current="page">{title}</span></li></ol></nav>

      <header className="lg-head">
        <p className="lg-kick">{kicker}</p>
        <h1>{title}</h1>
        <p className="lg-intro">{intro}</p>
        <p className="lg-meta"><span>Last updated: <time dateTime={updated}>{fmtDate(updated)}</time></span><span>Applies to {SITE_URL.replace("https://", "")}</span></p>
      </header>

      {key_points.length > 0 && (
        <aside className="lg-key" aria-labelledby="lg-key-h"><h2 id="lg-key-h">The short version</h2>
          <ul>{key_points.map((k) => <li key={k}>{k}</li>)}</ul></aside>
      )}

      <div className="lg-grid">
        <details className="lg-toc" open={typeof window !== "undefined" ? window.innerWidth > 860 : true}>
          <summary>On this page</summary>
          <ol>{sections.map((s) => <li key={s.id}><a href={`#${s.id}`} className={active === s.id ? "on" : ""}>{s.title}</a></li>)}</ol>
        </details>

        <div className="lg-body">
          {sections.map((s, i) => (
            <section key={s.id} id={s.id} aria-labelledby={s.id + "-h"}>
              <h2 id={s.id + "-h"}><span>{i + 1}.</span>{s.title}</h2>
              {s.body}
            </section>
          ))}
          <nav className="lg-more" aria-label="Related pages">
            <Link to={other.to}>{other.label}</Link>
            <Link to="/contactus">Contact us</Link>
            <Link to="/offeredcourses">Browse courses</Link>
          </nav>
        </div>
      </div>
    </main>
  );
}

export const Contact = () => (
  <ul className="lg-contact">
    <li>Email: <a href={`mailto:${ORG.email}`}>{ORG.email}</a></li>
    <li>Phone and WhatsApp: <a href="tel:+923284452954">0328-4452954</a></li>
    <li>Address: Ravi Block, Iqbal Town, Lahore, Pakistan</li>
  </ul>
);
