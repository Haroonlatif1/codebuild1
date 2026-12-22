import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSeo } from "./seo";
import { pkr } from "./courses";
import { SITE } from "../../config/siteConfig";
import { ORG, SITE_URL } from "../../config/entity";
import { FaqBlock, generalFaq, allFaq, faqNode } from "./CourseFaq";
import { orgNode, LastUpdated } from "./schema";
import { KIDS_AGES, useCatalog, courseHref, hubHref, feeOf } from "./courseCatalog";

/**
 * /courses – one page with every course: a fee and duration table, then full details for each course.
 * All text is plain HTML and always in the page (the filter only hides rows after a visitor uses it).
 */

const ORG_ID = SITE_URL + "/#organization";
const wa = (t) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
const clean = (s) => String(s || "").replace(/ \(draft\)$/, "");
const idOf = (g) => g.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const css = `
.ac{min-height:70vh;background:#07070f;box-shadow:0 0 0 100vmax #07070f;clip-path:inset(0 -100vmax);max-width:1180px;margin:0 auto;padding:28px 16px 70px;color:rgba(255,255,255,.88);font-family:"Dosis",system-ui,sans-serif}
.ac a{color:inherit}
.ac-crumbs{font-size:13px;color:rgba(255,255,255,.55);margin-bottom:16px}
.ac-crumbs ol{display:flex;gap:4px 8px;list-style:none;margin:0;padding:0;flex-wrap:wrap}
.ac-crumbs li+li::before{content:"/";margin-right:8px;opacity:.5}
.ac-crumbs a{text-decoration:none}.ac-crumbs a:hover{color:#ffa500}
.ac h1{font-size:clamp(1.9rem,4.4vw,3rem);line-height:1.1;margin:0 0 14px;color:#fff;font-weight:700}
.ac-lead{font-size:clamp(1.05rem,1.8vw,1.2rem);line-height:1.6;max-width:75ch;margin:0 0 22px}
.ac-tools{position:sticky;top:72px;z-index:20;display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:10px 0 12px;margin:0 0 22px;background:linear-gradient(#07070f 75%,rgba(7,7,15,0))}
.ac-seg{display:inline-flex;border:1px solid rgba(255,165,0,.4);border-radius:999px;overflow:hidden}
.ac-seg button{background:none;border:0;color:rgba(255,255,255,.8);font:700 13px/1 "Dosis",system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;padding:10px 16px;cursor:pointer}
.ac-seg button[aria-pressed="true"]{background:#ffa500;color:#0a0a0f}
.ac-seg button:focus-visible,.ac-q:focus-visible,.ac-jump a:focus-visible,.ac-btn:focus-visible{outline:3px solid #fff;outline-offset:2px}
.ac-q{flex:1;min-width:200px;max-width:340px;padding:10px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.05);color:#fff;font:600 14px "Dosis",system-ui,sans-serif}
.ac-q::placeholder{color:rgba(255,255,255,.45)}
.ac-jump{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 26px;padding:0;list-style:none}
.ac-jump a{display:inline-block;padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,.14);font-size:13px;font-weight:600;text-decoration:none}
.ac-jump a:hover{border-color:#ffa500;color:#ffa500}
.ac h2{font-size:clamp(1.3rem,2.6vw,1.8rem);color:#fff;margin:0 0 14px;scroll-margin-top:150px}
.ac-wrap{overflow-x:auto;border:1px solid rgba(255,255,255,.12);border-radius:12px;margin:0 0 44px}
.ac table{width:100%;border-collapse:collapse;min-width:720px;font-size:14.5px}
.ac caption{text-align:left;padding:14px 16px;font-weight:700;color:#fff}
.ac th,.ac td{padding:11px 14px;text-align:left;vertical-align:top;border-top:1px solid rgba(255,255,255,.08)}
.ac thead th{background:rgba(255,165,0,.1);color:#ffa500;font-size:12px;letter-spacing:.12em;text-transform:uppercase;border-top:0}
.ac tbody th{font-weight:700;color:#fff}.ac td a,.ac tbody th a{text-decoration:none}.ac tbody th a:hover{color:#ffa500}
.ac-s{opacity:.55;text-decoration:line-through;margin-left:6px;font-size:.9em}
.ac-group{margin:0 0 40px}
.ac-gtitle{font-size:1.05rem!important;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,165,0,.9)!important}
.ac-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:16px;list-style:none;margin:0;padding:0}
.ac-card{height:100%;display:flex;flex-direction:column;padding:20px;border-radius:14px;border:1px solid rgba(255,255,255,.12);background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.02))}
.ac-card h3{margin:0 0 8px;font-size:1.2rem;color:#fff;line-height:1.25}
.ac-card h3 a{text-decoration:none}.ac-card h3 a:hover{color:#ffa500}
.ac-tag{display:inline-block;margin-left:8px;font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:#ffa500;border:1px solid rgba(255,165,0,.4);border-radius:4px;padding:1px 6px;vertical-align:middle}
.ac-card p{margin:0 0 12px;line-height:1.55;color:rgba(255,255,255,.8)}
.ac-card dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:0 0 14px;font-size:14px}
.ac-card dt{color:rgba(255,255,255,.55);font-weight:600}.ac-card dd{margin:0;color:#fff;font-weight:600}
.ac-btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:auto}
.ac-btn{display:inline-flex;align-items:center;padding:9px 15px;border-radius:6px;font-weight:800;font-size:12px;letter-spacing:.07em;text-transform:uppercase;text-decoration:none!important;border:1px solid #ffa500;color:#ffa500!important;transition:background .2s,color .2s}
.ac-btn:hover,.ac-btn.fill{background:#ffa500;color:#0a0a0f!important}.ac-btn.fill:hover{background:transparent;color:#ffa500!important}
.ac-none{padding:28px;border:1px dashed rgba(255,255,255,.25);border-radius:12px;text-align:center}
.ac-note{font-size:13px;color:rgba(255,255,255,.55);margin-top:10px}
@media(max-width:640px){.ac-tools{top:72px}.ac-q{max-width:none}}
`;

export default function AllCourses() {
  const { ALL } = useCatalog();
  const [aud, setAud] = useState("all");
  const [q, setQ] = useState("");

  const kidsN = ALL.filter((c) => c.audience === "kids").length, adultsN = ALL.length - kidsN;
  const prices = ALL.map(feeOf).filter(Boolean).map((p) => p.price);
  const from = prices.length ? Math.min(...prices) : null;

  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return ALL.filter((c) => (aud === "all" || c.audience === aud) && (!t || [c.name, c.group, clean(c.desc), c.learn.join(" ")].join(" ").toLowerCase().includes(t)));
  }, [ALL, aud, q]);

  const groups = useMemo(() => {
    const m = new Map(); shown.forEach((c) => { if (!m.has(c.group)) m.set(c.group, []); m.get(c.group).push(c); }); return [...m.entries()];
  }, [shown]);

  const faq = [...allFaq(kidsN, adultsN), ...generalFaq(false).slice(0, 4)];
  const crumbs = [{ name: "Home", to: "/" }, { name: "All Courses", to: "/courses" }];
  useSeo({
    title: "All Courses: Fees, Duration and Details | CodeBuild Academy",
    description: `Every CodeBuild Academy course in one place: ${kidsN} kids courses (ages 6–16) and ${adultsN} adult courses with fees, duration, topics and how to enroll. Live online classes in Lahore and across Pakistan.`,
    path: "/courses",
    jsonLd: { "@context": "https://schema.org", "@graph": [orgNode(),
      { "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE_URL + c.to })) },
      { "@type": "ItemList", name: "CodeBuild Academy courses", numberOfItems: ALL.length,
        itemListElement: ALL.map((c, i) => { const p = feeOf(c); return { "@type": "ListItem", position: i + 1, item: { "@type": "Course", name: c.name, description: clean(c.desc), url: SITE_URL + courseHref(c), provider: { "@id": ORG_ID }, teaches: c.learn, ...(p ? { offers: { "@type": "Offer", price: String(p.price), priceCurrency: "PKR", category: "Paid" } } : {}) } }; }) }, faqNode(faq)] },
  });

  return (
    <main className="ac">
      <style>{css}</style>
      <nav className="ac-crumbs" aria-label="Breadcrumb"><ol><li><Link to="/">Home</Link></li><li><span aria-current="page">All Courses</span></li></ol></nav>
      <h1>All CodeBuild Academy Courses</h1>
      <p className="ac-lead">
        CodeBuild Academy teaches {ALL.length} live online courses: {kidsN} for kids aged 6 to 16 and {adultsN} for adults aged 16 and above, covering AI, web development, programming, cyber security, blockchain, digital marketing and Microsoft Office.
        {from ? ` Course fees start from ${pkr(from)}.` : ""} Every course ends with a certificate, and students in Lahore and across Pakistan can join from home. Fees, duration and topics for each course are listed below.
      </p>

      <div className="ac-tools" role="search">
        <div className="ac-seg" role="group" aria-label="Show courses for">
          {[["all", "All"], ["kids", "Kids"], ["adults", "Adults"]].map(([k, l]) => <button key={k} type="button" aria-pressed={aud === k} onClick={() => setAud(k)}>{l}</button>)}
        </div>
        <input className="ac-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a course or topic" aria-label="Search courses" />
      </div>

      {shown.length === 0 ? (
        <div className="ac-none"><p>No course matches that search.</p><button type="button" className="ac-btn" onClick={() => { setQ(""); setAud("all"); }}>Show all courses</button></div>
      ) : (<>
        <ul className="ac-jump" aria-label="Jump to a category">
          {groups.map(([g]) => <li key={g}><a href={`#${idOf(g)}`}>{g}</a></li>)}
        </ul>

        <div className="ac-wrap" role="region" aria-label="Course fees and duration table" tabIndex={0}>
          <table>
            <caption>Course fees, duration and topics at a glance</caption>
            <thead><tr><th scope="col">Course</th><th scope="col">For</th><th scope="col">Duration</th><th scope="col">Fee</th><th scope="col">Topics</th></tr></thead>
            <tbody>
              {shown.map((c) => { const p = feeOf(c); return (
                <tr key={c.slug}>
                  <th scope="row"><Link to={courseHref(c)}>{c.name}</Link></th>
                  <td>{c.audience === "kids" ? KIDS_AGES : "16 and above"}</td>
                  <td>{c.duration || "Shared on WhatsApp"}</td>
                  <td>{p ? <>{pkr(p.price)}{p.original ? <span className="ac-s">{pkr(p.original)}</span> : null}</> : "Fee on WhatsApp"}</td>
                  <td>{c.learn.join(", ")}</td>
                </tr>); })}
            </tbody>
          </table>
        </div>

        {groups.map(([g, list]) => (
          <section className="ac-group" key={g} aria-labelledby={`h-${idOf(g)}`}>
            <h2 className="ac-gtitle" id={idOf(g)}><span id={`h-${idOf(g)}`}>{g}</span>{g === "Kids Courses" ? ` (${KIDS_AGES})` : ""}</h2>
            <ul className="ac-list">
              {list.map((c) => { const p = feeOf(c); return (
                <li key={c.slug}>
                  <article className="ac-card">
                    <h3><Link to={courseHref(c)}>{c.name}</Link>{c.tag && <span className="ac-tag">{c.tag}</span>}</h3>
                    <p>{clean(c.desc)}</p>
                    <dl>
                      <dt>For</dt><dd>{c.audience === "kids" ? `Kids, ${KIDS_AGES}` : "Adults, 16 and above"}</dd>
                      <dt>Duration</dt><dd>{c.duration || "Shared on WhatsApp"}</dd>
                      <dt>Fee</dt><dd>{p ? <>{pkr(p.price)}{p.original ? <span className="ac-s">{pkr(p.original)}</span> : null}</> : "Fee on WhatsApp"}</dd>
                      <dt>Format</dt><dd>Live online, certificate included</dd>
                      <dt>You will learn</dt><dd>{c.learn.join(", ")}</dd>
                    </dl>
                    <div className="ac-btns">
                      <Link className="ac-btn fill" to={courseHref(c)}>Course details</Link>
                      <a className="ac-btn" href={wa(`Hi CodeBuild Academy, I want to enroll in ${c.name}.`)} target="_blank" rel="noopener noreferrer">Enroll on WhatsApp</a>
                    </div>
                  </article>
                </li>); })}
            </ul>
          </section>
        ))}
      </>)}

      <FaqBlock qa={faq} title="All courses: common questions" id="ac-faq-h" />
      <p className="ac-note">Browse by audience: <Link to={hubHref("kids")}>Kids Courses</Link> · <Link to={hubHref("adults")}>Adult Courses</Link> · <Link to="/offeredcourses">Courses, batches and syllabus</Link>. Fees may change, so confirm the current fee on WhatsApp before you pay.</p>
      <LastUpdated />
    </main>
  );
}