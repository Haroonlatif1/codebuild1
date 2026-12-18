import React from "react";
import { Link, useParams } from "react-router-dom";
import { useSeo } from "./seo";
import { pkr } from "./courses";
import { SITE, KIDS_OFFER } from "../../config/siteConfig";
import { ORG, SITE_URL } from "../../config/entity";
import { orgNode, LastUpdated } from "./schema";
import { FaqBlock, generalFaq, hubFaq, faqNode } from "./CourseFaq";
import { ALL, KIDS_COURSES, ADULT_GROUPS, KIDS_AGES, bySlug, courseHref, hubHref, feeOf } from "./courseCatalog";

/**
 * One component for every course URL:
 *   /courses/kids       – all kids courses
 *   /courses/adults     – all adult courses
 *   /courses/:slug      – a single course (see courseCatalog.js)
 * Each page has one h1, answer-first text in plain HTML, breadcrumbs, internal links and Course / FAQ / Breadcrumb schema.
 */

const ORG_ID = SITE_URL + "/#organization";
const wa = (t) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
const list = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}` : a[0] || "");

const css = `
.cp{min-height:70vh;background:#07070f;box-shadow:0 0 0 100vmax #07070f;clip-path:inset(0 -100vmax);max-width:1100px;margin:0 auto;padding:28px 16px 64px;color:rgba(255,255,255,.88);font-family:"Dosis",system-ui,sans-serif}
.cp a{color:inherit}
.cp-crumbs{font-size:13px;color:rgba(255,255,255,.55);margin-bottom:18px}
.cp-crumbs ol{display:flex;flex-wrap:wrap;gap:4px 8px;list-style:none;margin:0;padding:0}
.cp-crumbs li+li::before{content:"/";margin-right:8px;opacity:.5}
.cp-crumbs a{text-decoration:none}.cp-crumbs a:hover{color:#ffa500}
.cp h1{font-size:clamp(1.9rem,4.4vw,3rem);line-height:1.1;margin:0 0 14px;color:#fff;font-weight:700}
.cp-lead{font-size:clamp(1.05rem,1.8vw,1.2rem);line-height:1.6;max-width:70ch;margin:0 0 20px;color:rgba(255,255,255,.9)}
.cp-facts{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 22px;padding:0;list-style:none}
.cp-facts li{padding:8px 14px;border-radius:999px;border:1px solid rgba(255,165,0,.35);background:rgba(255,165,0,.08);font-size:14px;font-weight:600}
.cp-facts b{color:#ffa500;font-weight:700}
.cp-cta{display:flex;flex-wrap:wrap;gap:12px;margin:0 0 40px}
.cp-btn{display:inline-flex;align-items:center;gap:8px;padding:12px 22px;border-radius:6px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:13px;text-decoration:none!important;border:1px solid #ffa500;color:#ffa500!important;transition:background .2s,color .2s}
.cp-btn:hover{background:#ffa500;color:#0a0a0f!important}
.cp-btn.fill{background:#ffa500;color:#0a0a0f!important}.cp-btn.fill:hover{background:transparent;color:#ffa500!important}
.cp-btn:focus-visible{outline:3px solid #fff;outline-offset:3px}
.cp h2{font-size:clamp(1.3rem,2.6vw,1.75rem);color:#fff;margin:0 0 14px}
.cp section{margin:0 0 40px}
.cp-learn{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;list-style:none;margin:0;padding:0}
.cp-learn li{padding:12px 14px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1)}
.cp-faq article{padding:16px 18px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.03);margin-bottom:12px}
.cp-faq h3{font-size:1.05rem;margin:0 0 6px;color:#fff}.cp-faq p{margin:0;line-height:1.6}
.cp-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;list-style:none;margin:0;padding:0}
.cp-grid>li{display:flex}
.cp-card{display:block;flex:1;min-width:0;padding:16px 18px;border-radius:12px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04);text-decoration:none!important;transition:transform .2s,border-color .2s}
.cp-card:hover{transform:translateY(-3px);border-color:rgba(255,165,0,.55)}
.cp-card:focus-visible{outline:3px solid #ffa500;outline-offset:2px}
.cp-card h3{font-size:1.05rem;margin:0 0 6px;color:#fff}.cp-card p{margin:0;font-size:.93rem;line-height:1.5;color:rgba(255,255,255,.7)}
.cp-card small{display:inline-block;margin-top:8px;font-size:12px;font-weight:700;color:#ffa500;letter-spacing:.05em}
.cp-group{margin-bottom:30px}.cp-group h2{font-size:1.1rem;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,165,0,.85)}
.cp-note{margin-top:8px;font-size:13px;color:rgba(255,255,255,.5)}
`;


function qaFor(c) {
  const p = feeOf(c), dur = c.duration;
  const fee = p
    ? `The ${c.name} course at ${ORG.name} costs ${pkr(p.price)}${p.original ? ` (regular fee ${pkr(p.original)}, ${p.off}% off)` : ""}.`
    : `The fee for the ${c.name} course is shared on WhatsApp, because it depends on the batch.`;
  const who = c.audience === "kids" ? `children aged 6 to 16` : `learners aged 16 and above`;
  return [
    { q: `How much does the ${c.name} course cost in Lahore?`,
      a: `${fee} ${dur ? `It runs for ${dur} as live online classes` : "It is taught as live online classes"} with a certificate on completion, so students in Lahore and across Pakistan can join from home.` },
    { q: `How long is the ${c.name} course?`,
      a: dur ? `The course lasts ${dur}. Batch timings are shared when you enroll or contact us on WhatsApp.` : `The duration and batch timings are confirmed when you contact us on WhatsApp, because they depend on the batch.` },
    { q: `What will I learn in ${c.name}?`, a: `You will learn ${list(c.learn)}. ${c.desc.replace(/ \(draft\)$/, "")}` },
    ...(c.slug === "ai-for-kids" && KIDS_OFFER ? [{ q: "Is the AI for Kids course refundable?", a: `Yes. After you pay, your payment is checked within ${KIDS_OFFER.verifyHours} hours, and the course is 100% refundable after ${KIDS_OFFER.refundAfterClasses} classes if you do not find it useful.` }] : []),
    { q: `Who is the ${c.name} course for?`, a: `It is designed for ${who}. Ask us on WhatsApp if you are unsure whether it is the right level.` },
  ];
}

const Crumbs = ({ items }) => (
  <nav className="cp-crumbs" aria-label="Breadcrumb">
    <ol>
      {items.map((it, i) => <li key={it.name}>{it.to && i < items.length - 1 ? <Link to={it.to}>{it.name}</Link> : <span aria-current={i === items.length - 1 ? "page" : undefined}>{it.name}</span>}</li>)}
    </ol>
  </nav>
);
const crumbSchema = (items) => ({ "@type": "BreadcrumbList", itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: SITE_URL + (it.to || "/") })) });

function Card({ c }) {
  const p = feeOf(c);
  return (
    <li>
      <Link to={courseHref(c)} className="cp-card">
        <h3>{c.name}</h3>
        <p>{(c.blurb || c.desc).replace(/ \(draft\)$/, "")}</p>
        <small>{c.duration ? `${c.duration}` : "Duration on request"}{p ? ` · ${pkr(p.price)}` : ""}</small>
      </Link>
    </li>
  );
}

function Hub({ aud }) {
  const kids = aud === "kids";
  const title = kids ? "Kids Courses: AI, Coding and Digital Skills" : "Adult Courses: AI, Web Development, Programming and More";
  const desc = kids
    ? `Online courses for children aged 6 to 16 in Lahore and across Pakistan: AI, game development, web development, digital marketing and ethical hacking basics.`
    : `Live online IT courses for adults in Lahore and across Pakistan: AI, AI automation, web development, programming, ethical hacking, blockchain, digital marketing and Microsoft Office.`;
  const crumbs = [{ name: "Home", to: "/" }, { name: "Courses", to: "/offeredcourses" }, { name: kids ? "Kids Courses" : "Adult Courses", to: hubHref(aud) }];
  const items = kids ? KIDS_COURSES : ADULT_GROUPS.flatMap((g) => g.courses);
  const faq = [...hubFaq(kids, items.length), ...generalFaq(kids)];
  useSeo({
    title: kids ? "Kids Courses (Ages 6–16): AI, Coding and Digital Skills" : "Adult Courses: AI, Web Development, Programming, Security",
    description: desc, path: hubHref(aud),
    jsonLd: { "@context": "https://schema.org", "@graph": [orgNode(), crumbSchema(crumbs),
      { "@type": "ItemList", name: kids ? "Kids Courses" : "Adult Courses", itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, url: SITE_URL + courseHref(c) })) }, faqNode(faq)] },
  });
  return (
    <main className="cp">
      <style>{css}</style>
      <Crumbs items={crumbs} />
      <h1>{kids ? `Kids Courses (${KIDS_AGES})` : "Adult Courses (Ages 16 and above)"}</h1>
      <p className="cp-lead">{desc} Every course is taught live online by CodeBuild Academy and ends with a certificate. Fees and batch timings are on each course page.</p>
      <div className="cp-cta">
        <Link className="cp-btn fill" to="/">Enroll now</Link>
        <a className="cp-btn" href={wa(kids ? "Hi CodeBuild Academy, I want to know about kids courses." : "Hi CodeBuild Academy, I want to know about adult courses.")} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
      </div>
      {kids ? (
        <section aria-label="Kids courses"><ul className="cp-grid">{KIDS_COURSES.map((c) => <Card key={c.slug} c={c} />)}</ul></section>
      ) : ADULT_GROUPS.map((g) => (
        <section className="cp-group" key={g.group} aria-label={g.group}><h2>{g.group}</h2><ul className="cp-grid">{g.courses.map((c) => <Card key={c.slug} c={c} />)}</ul></section>
      ))}
      <FaqBlock qa={faq} title={kids ? "Kids courses: common questions" : "Adult courses: common questions"} id="cp-hubfaq-h" />
      <p className="cp-note">Looking for something else? See <Link to="/offeredcourses">all courses, fees and batches</Link>.</p>
      <LastUpdated />
    </main>
  );
}

function Course({ c }) {
  const kids = c.audience === "kids";
  const p = feeOf(c), qa = qaFor(c);
  const hub = { name: kids ? "Kids Courses" : "Adult Courses", to: hubHref(c.audience) };
  const crumbs = [{ name: "Home", to: "/" }, { name: "Courses", to: "/offeredcourses" }, hub, { name: c.name, to: `/courses/${c.slug}` }];
  const faq = [...qa, ...generalFaq(kids)];
  const related = ALL.filter((x) => x.group === c.group && x.slug !== c.slug).slice(0, 6);
  const url = `${SITE_URL}/courses/${c.slug}`;
  useSeo({
    title: `${c.name}${kids ? " (Kids)" : ""}: Fees, Duration and Syllabus | ${ORG.name}`,
    description: `${c.desc.replace(/ \(draft\)$/, "")} Live online classes in Lahore and across Pakistan${p ? `, fee ${pkr(p.price)}` : ""}.`.slice(0, 300),
    path: `/courses/${c.slug}`,
    jsonLd: { "@context": "https://schema.org", "@graph": [orgNode(), crumbSchema(crumbs),
      { "@type": "Course", "@id": url + "#course", name: c.name, description: c.desc.replace(/ \(draft\)$/, ""), url, provider: { "@id": ORG_ID }, teaches: c.learn, inLanguage: "en",
        audience: { "@type": "EducationalAudience", educationalRole: kids ? "student" : "student", audienceType: kids ? "Children aged 6 to 16" : "Adults, 16 and above" },
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", ...(/^\d+ months?$/.test(c.duration || "") ? { courseWorkload: `P${parseInt(c.duration, 10)}M` } : {}) },
        ...(p ? { offers: { "@type": "Offer", category: "Paid", price: String(p.price), priceCurrency: "PKR", availability: "https://schema.org/InStock", url } } : {}) },
      faqNode(faq)] },
  });
  return (
    <main className="cp">
      <style>{css}</style>
      <Crumbs items={crumbs} />
      <h1>{c.name}{kids ? ` (${KIDS_AGES})` : ""}</h1>
      <p className="cp-lead">{p ? qa[0].a : `${c.desc.replace(/ \(draft\)$/, "")} It is taught as live online classes with a certificate on completion. The fee and batch timings are shared on WhatsApp.`}</p>
      <ul className="cp-facts" aria-label="Course facts">
        <li>Audience: <b>{kids ? KIDS_AGES : "16 and above"}</b></li>
        <li>Duration: <b>{c.duration || "Shared on WhatsApp"}</b></li>
        <li>Fee: <b>{p ? pkr(p.price) : "Fee on WhatsApp"}</b>{p && p.original ? <> <s style={{ opacity: .6 }}>{pkr(p.original)}</s></> : null}</li>
        <li>Format: <b>Live online, certificate included</b></li>
      </ul>
      <div className="cp-cta">
        <Link className="cp-btn fill" to={c.enroll || "/"}>Enroll now</Link>
        <a className="cp-btn" href={wa(`Hi CodeBuild Academy, I want details about ${c.name}.`)} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</a>
        <Link className="cp-btn" to="/Certificate-verification">Verify a certificate</Link>
      </div>
      <section aria-labelledby="cp-learn-h"><h2 id="cp-learn-h">What you will learn</h2>
        <ul className="cp-learn">{c.learn.map((l) => <li key={l}>{l}</li>)}</ul>
        <p className="cp-note">{c.desc.replace(/ \(draft\)$/, "")}</p>
      </section>
      {c.slug === "ai-for-kids" && KIDS_OFFER && Array.isArray(KIDS_OFFER.modules) && (
        <section aria-labelledby="cp-out-h"><h2 id="cp-out-h">Course outline: {KIDS_OFFER.days} days, {KIDS_OFFER.modules.length} modules</h2>
          <ul className="cp-grid">{KIDS_OFFER.modules.map((m) => (
            <li key={m.n}><div className="cp-card" style={{ cursor: "default" }}><h3>{m.title}</h3><p>{m.text}</p><small>{m.days}</small></div></li>
          ))}</ul>
          <p className="cp-note">Payment is checked within {KIDS_OFFER.verifyHours} hours and the course is 100% refundable after {KIDS_OFFER.refundAfterClasses} classes if you do not find it useful. <Link to="/ai-kids-enroll">See the offer and enroll</Link>.</p>
        </section>
      )}
      <FaqBlock qa={faq} title={`Common questions about ${c.name}`} id="cp-faq-h" />
      {related.length > 0 && (
        <section aria-labelledby="cp-rel-h"><h2 id="cp-rel-h">Related {kids ? "kids" : ""} courses</h2>
          <ul className="cp-grid">{related.map((r) => <Card key={r.slug} c={r} />)}</ul>
        </section>
      )}
      <p className="cp-note">Back to <Link to={hub.to}>{hub.name}</Link> or <Link to="/offeredcourses">all courses, fees and batches</Link>.</p>
      <LastUpdated />
    </main>
  );
}

export default function CoursePage() {
  const { slug } = useParams();
  const course = bySlug(slug);
  const aud = slug === "kids" || slug === "adults" ? slug : null;
  // hooks inside Hub / Course are fine: exactly one of them renders for a given URL
  if (aud) return <Hub aud={aud} />;
  if (course) return <Course c={course} />;
  return (
    <main className="cp"><style>{css}</style>
      <h1>Course not found</h1>
      <p className="cp-lead">We could not find that course. Browse <Link to="/courses/kids">kids courses</Link>, <Link to="/courses/adults">adult courses</Link> or <Link to="/offeredcourses">all courses and fees</Link>.</p>
    </main>
  );
}