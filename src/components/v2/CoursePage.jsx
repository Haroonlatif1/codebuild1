import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSeo } from "./seo";
import { pkr } from "./courses";
import { SITE, KIDS_OFFER } from "../../config/siteConfig";
import { ORG, SITE_URL } from "../../config/entity";
import { orgNode, LastUpdated } from "./schema";
import { FaqBlock, generalFaq, hubFaq, faqNode } from "./CourseFaq";
import { FaUserGraduate, FaRegClock, FaVideo, FaCertificate, FaCheck, FaWhatsapp, FaArrowRight } from "react-icons/fa";
import { CourseCover, youtubeId } from "./CourseArt";
import { KIDS_AGES, useCatalog, courseHref, hubHref, feeOf } from "./courseCatalog";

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

.cp-hero{display:grid;grid-template-columns:1.05fr .95fr;gap:34px;align-items:center;margin:0 0 30px}
@media(max-width:860px){.cp-hero{grid-template-columns:1fr;gap:22px}.cp-hero-pic{order:-1}}
.cp-kick{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px;font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#ffa500}
.cp-kick i{font-style:normal;padding:3px 10px;border-radius:99px;background:#ffa500;color:#0a0a0f;letter-spacing:.08em}
.cp-hero h1{margin:0 0 12px}.cp-hero h1 small{display:block;font-size:.42em;font-weight:600;letter-spacing:.04em;color:rgba(255,255,255,.6);margin-top:6px}
.cp-hero .cp-lead{max-width:48ch;margin:0 0 18px}
.cp-price{display:flex;align-items:baseline;flex-wrap:wrap;gap:6px 12px;margin:0 0 18px}
.cp-price b{font-size:2rem;color:#ffa500;line-height:1}.cp-price s{opacity:.55}.cp-price em{font-style:normal;font-size:12px;font-weight:800;letter-spacing:.08em;padding:3px 9px;border-radius:99px;background:rgba(34,197,94,.18);color:#4ade80}
.cp-price span{font-size:14px;color:rgba(255,255,255,.65)}
.cp-hero .cp-cta{margin:0}
.cp-hero-pic{position:relative}
.cp-frame{aspect-ratio:4/3;border-radius:22px;overflow:hidden;border:1px solid rgba(255,255,255,.14);box-shadow:0 24px 70px -20px rgba(255,165,0,.35),0 0 0 6px rgba(255,255,255,.03);background:#0d0d1c}
.cp-frame img,.cp-frame svg{width:100%;height:100%;object-fit:cover;display:block}
.cp-float{position:absolute;display:flex;align-items:center;gap:8px;padding:9px 14px;border-radius:12px;background:rgba(10,10,20,.82);border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(8px);font-size:13px;font-weight:700;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.45)}
.cp-float svg{color:#ffa500}
.cp-float.f1{left:-14px;bottom:26px}.cp-float.f2{right:-10px;top:22px}
@media(max-width:860px){.cp-float.f1{left:8px}.cp-float.f2{right:8px}}
.cp-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;list-style:none;margin:0 0 44px;padding:0}
@media(max-width:760px){.cp-stats{grid-template-columns:repeat(2,1fr)}}
.cp-stats li{display:flex;gap:12px;align-items:center;padding:16px;border-radius:14px;background:linear-gradient(160deg,rgba(255,165,0,.1),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.1)}
.cp-stats svg{font-size:22px;color:#ffa500;flex:none}
.cp-stats span{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.55)}
.cp-stats b{display:block;font-size:1.05rem;color:#fff;line-height:1.25}
.cp-sec-h{display:flex;align-items:end;justify-content:space-between;gap:12px;margin:0 0 16px}
.cp-sec-h h2{margin:0}
.cp-points{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;list-style:none;margin:0;padding:0}
.cp-points li{position:relative;display:flex;gap:14px;align-items:center;padding:18px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);font-weight:700;font-size:1.05rem;color:#fff;transition:transform .2s,border-color .2s}
.cp-points li:hover{transform:translateY(-3px);border-color:rgba(255,165,0,.55)}
.cp-points .n{flex:none;width:40px;height:40px;border-radius:11px;display:grid;place-items:center;background:rgba(255,165,0,.14);color:#ffa500;font-size:15px;border:1px solid rgba(255,165,0,.35)}
.cp-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;list-style:none;margin:0;padding:0;counter-reset:s}
@media(max-width:760px){.cp-steps{grid-template-columns:1fr}}
.cp-steps li{counter-increment:s;padding:18px;border-radius:14px;border:1px dashed rgba(255,165,0,.4);background:rgba(255,165,0,.04)}
.cp-steps li:before{content:counter(s);display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#ffa500;color:#0a0a0f;font-weight:800;margin-bottom:10px}
.cp-steps b{display:block;color:#fff;font-size:1.05rem}.cp-steps span{font-size:.93rem;color:rgba(255,255,255,.7)}
.cp-gal{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}
.cp-gal img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:14px;border:1px solid rgba(255,255,255,.12);display:block}
.cp-vid{position:relative;aspect-ratio:16/9;border-radius:16px;overflow:hidden;border:1px solid rgba(255,255,255,.14);background:#000}
.cp-vid iframe,.cp-vid button{position:absolute;inset:0;width:100%;height:100%;border:0}
.cp-vid button{cursor:pointer;padding:0;background:#000 center/cover no-repeat}
.cp-vid button span{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:74px;height:74px;border-radius:50%;background:#ffa500;display:grid;place-items:center;box-shadow:0 0 0 10px rgba(255,165,0,.25);transition:transform .2s}
.cp-vid button:hover span{transform:translate(-50%,-50%) scale(1.08)}
.cp-vid button span:after{content:"";margin-left:5px;border-left:22px solid #0a0a0f;border-top:13px solid transparent;border-bottom:13px solid transparent}
.cp-vid button:focus-visible{outline:3px solid #ffa500;outline-offset:-3px}
.cp-band{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;padding:24px 26px;border-radius:18px;background:linear-gradient(120deg,rgba(255,165,0,.18),rgba(124,58,237,.16));border:1px solid rgba(255,165,0,.4)}
.cp-band h2{margin:0 0 4px}.cp-band p{margin:0;color:rgba(255,255,255,.75)}
.cp-tl{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px;list-style:none;margin:0;padding:0}
.cp-tl li{padding:16px;border-radius:14px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-top:3px solid #ffa500}
.cp-tl small{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#ffa500;font-weight:800}
.cp-tl b{display:block;color:#fff;margin:4px 0}.cp-tl span{font-size:.92rem;color:rgba(255,255,255,.7);line-height:1.5}
.cp-thumb{aspect-ratio:16/9;overflow:hidden;border-radius:10px;margin:-4px -6px 12px;background:#0d0d1c}
.cp-thumb img,.cp-thumb svg{width:100%;height:100%;object-fit:cover;display:block;transition:transform .35s}
.cp-card:hover .cp-thumb img,.cp-card:hover .cp-thumb svg{transform:scale(1.05)}
.cp-sticky{display:none}
@media(max-width:700px){
 .cp{padding-bottom:96px}
 .cp-sticky{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:900;gap:10px;align-items:center;justify-content:space-between;padding:10px 14px;background:rgba(8,8,16,.96);border-top:1px solid rgba(255,165,0,.4);backdrop-filter:blur(8px)}
 .cp-sticky b{color:#ffa500;font-size:1.1rem;line-height:1.1}.cp-sticky small{display:block;color:rgba(255,255,255,.6);font-size:11px}
 .cp-sticky .cp-btn{padding:11px 18px}
}
@media(prefers-reduced-motion:reduce){.cp *{transition:none!important}}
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
        <div className="cp-thumb"><CourseCover c={c} /></div>
        <h3>{c.name}</h3>
        <p>{(c.blurb || c.desc).replace(/ \(draft\)$/, "")}</p>
        <small>{c.duration ? `${c.duration}` : "Duration on request"}{p ? ` · ${pkr(p.price)}` : ""}</small>
      </Link>
    </li>
  );
}

function Hub({ aud }) {
  const { KIDS_COURSES, ADULT_GROUPS } = useCatalog();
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
  const faq = [...qa, ...(c.faq || []), ...generalFaq(kids)];
  const { ALL } = useCatalog();
  const related = ALL.filter((x) => x.group === c.group && x.slug !== c.slug).slice(0, 6);
  const url = `${SITE_URL}/courses/${c.slug}`;
  useSeo({
    title: c.seoTitle || `${c.name}${kids ? " (Kids)" : ""}: Fees, Duration and Syllabus | ${ORG.name}`,
    description: c.seoDesc || `${c.desc.replace(/ \(draft\)$/, "")} Live online classes in Lahore and across Pakistan${p ? `, fee ${pkr(p.price)}` : ""}.`.slice(0, 300),
    path: `/courses/${c.slug}`,
    jsonLd: { "@context": "https://schema.org", "@graph": [orgNode(), crumbSchema(crumbs),
      { "@type": "Course", "@id": url + "#course", name: c.name, description: c.desc.replace(/ \(draft\)$/, ""), url, provider: { "@id": ORG_ID }, teaches: c.learn, inLanguage: "en", ...(c.image ? { image: c.image } : {}),
        audience: { "@type": "EducationalAudience", educationalRole: kids ? "student" : "student", audienceType: kids ? "Children aged 6 to 16" : "Adults, 16 and above" },
        hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", ...(/^\d+ months?$/.test(c.duration || "") ? { courseWorkload: `P${parseInt(c.duration, 10)}M` } : {}) },
        ...(p ? { offers: { "@type": "Offer", category: "Paid", price: String(p.price), priceCurrency: "PKR", availability: "https://schema.org/InStock", url } } : {}) },
      faqNode(faq)] },
  });
  const clean = c.desc.replace(/ \(draft\)$/, "");
  const lead = (clean.match(/^.*?[.!?](\s|$)/) || [clean])[0].trim();
  const vid = youtubeId(c.video);
  const [play, setPlay] = useState(false);
  const enrollTo = c.enroll || "/";
  const askUrl = wa(`Hi CodeBuild Academy, I want details about ${c.name}.`);
  return (
    <main className="cp">
      <style>{css}</style>
      <Crumbs items={crumbs} />

      <header className="cp-hero">
        <div>
          <p className="cp-kick">{kids ? `Kids course · ${KIDS_AGES}` : "Adult course"}{c.tag ? <i>{c.tag}</i> : null}</p>
          <h1>{c.name}{kids ? <small>{KIDS_AGES}</small> : null}</h1>
          <p className="cp-lead">{lead}</p>
          <div className="cp-price">
            {p ? <><b>{pkr(p.price)}</b>{p.original ? <><s>{pkr(p.original)}</s><em>{p.off}% OFF</em></> : null}</> : <b style={{ fontSize: "1.4rem" }}>Fee on WhatsApp</b>}
            <span>{c.duration ? `${c.duration} · ` : ""}live online</span>
          </div>
          <div className="cp-cta">
            <Link className="cp-btn fill" to={enrollTo}>Enroll now <FaArrowRight aria-hidden="true" /></Link>
            <a className="cp-btn" href={askUrl} target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> Ask on WhatsApp</a>
          </div>
        </div>
        <div className="cp-hero-pic">
          <div className="cp-frame"><CourseCover c={c} eager /></div>
          <span className="cp-float f1"><FaVideo aria-hidden="true" /> Live online classes</span>
          <span className="cp-float f2"><FaCertificate aria-hidden="true" /> Certificate included</span>
        </div>
      </header>

      <ul className="cp-stats" aria-label="Course facts">
        <li><FaUserGraduate aria-hidden="true" /><div><span>For</span><b>{kids ? KIDS_AGES : "Ages 16+"}</b></div></li>
        <li><FaRegClock aria-hidden="true" /><div><span>Duration</span><b>{c.duration || "On WhatsApp"}</b></div></li>
        <li><FaVideo aria-hidden="true" /><div><span>Format</span><b>Live online</b></div></li>
        <li><FaCertificate aria-hidden="true" /><div><span>Certificate</span><b>Included</b></div></li>
      </ul>

      {c.learn.length > 0 && (
        <section aria-labelledby="cp-learn-h"><div className="cp-sec-h"><h2 id="cp-learn-h">What you will learn</h2></div>
          <ul className="cp-points">{c.learn.slice(0, 8).map((l, i) => <li key={l}><span className="n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>{l}</li>)}</ul>
        </section>
      )}

      {c.slug === "ai-for-kids" && KIDS_OFFER && Array.isArray(KIDS_OFFER.modules) && (
        <section aria-labelledby="cp-out-h"><div className="cp-sec-h"><h2 id="cp-out-h">{KIDS_OFFER.days} days, {KIDS_OFFER.modules.length} modules</h2></div>
          <ul className="cp-tl">{KIDS_OFFER.modules.map((m) => <li key={m.n}><small>{m.days}</small><b>{m.title}</b><span>{m.text}</span></li>)}</ul>
          <p className="cp-note">Payment is checked within {KIDS_OFFER.verifyHours} hours. 100% refundable after {KIDS_OFFER.refundAfterClasses} classes if you do not find it useful. <Link to="/ai-kids-enroll">See the offer</Link>.</p>
        </section>
      )}

      {(vid || (c.gallery && c.gallery.length > 0)) && (
        <section aria-labelledby="cp-med-h"><div className="cp-sec-h"><h2 id="cp-med-h">See it in action</h2></div>
          {vid && (
            <div className="cp-vid" style={{ marginBottom: c.gallery && c.gallery.length ? 12 : 0 }}>
              {play
                ? <iframe src={`https://www.youtube-nocookie.com/embed/${vid}?autoplay=1&rel=0`} title={`${c.name} video`} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
                : <button type="button" onClick={() => setPlay(true)} aria-label={`Play video: ${c.name}`} style={{ backgroundImage: `url(https://i.ytimg.com/vi/${vid}/hqdefault.jpg)` }}><span /></button>}
            </div>
          )}
          {c.gallery && c.gallery.length > 0 && <div className="cp-gal">{c.gallery.slice(0, 6).map((g, i) => <img key={g} src={g} alt={`${c.name} class photo ${i + 1}`} loading="lazy" decoding="async" width="640" height="480" />)}</div>}
        </section>
      )}

      <section aria-labelledby="cp-how-h"><div className="cp-sec-h"><h2 id="cp-how-h">How to join</h2></div>
        <ol className="cp-steps">
          <li><b>Message us</b><span>Tell us the course name on WhatsApp or press Enroll.</span></li>
          <li><b>Pick a batch</b><span>We confirm timings and the fee with you.</span></li>
          <li><b>Start learning</b><span>Join live classes and get your certificate.</span></li>
        </ol>
      </section>

      <section aria-label="Enroll"><div className="cp-band">
        <div><h2>Ready to start {c.name}?</h2><p>{p ? `${pkr(p.price)} · ` : ""}{c.duration ? `${c.duration} · ` : ""}live online · certificate included</p></div>
        <Link className="cp-btn fill" to={enrollTo}>Enroll now <FaArrowRight aria-hidden="true" /></Link>
      </div></section>

      <FaqBlock qa={faq} title={`Common questions about ${c.name}`} id="cp-faq-h" />

      {related.length > 0 && (
        <section aria-labelledby="cp-rel-h"><div className="cp-sec-h"><h2 id="cp-rel-h">More {kids ? "kids " : ""}courses</h2></div>
          <ul className="cp-grid">{related.slice(0, 3).map((r) => <Card key={r.slug} c={r} />)}</ul>
        </section>
      )}
      <p className="cp-note">Back to <Link to={hub.to}>{hub.name}</Link> or <Link to="/offeredcourses">all courses, fees and batches</Link>.</p>
      <LastUpdated />

      <div className="cp-sticky">
        <div><b>{p ? pkr(p.price) : "Fee on WhatsApp"}</b><small>{c.duration || "Live online"}</small></div>
        <Link className="cp-btn fill" to={enrollTo}>Enroll now</Link>
      </div>
    </main>
  );
}

export default function CoursePage() {
  const { slug } = useParams();
  const { bySlug, ready } = useCatalog();
  const course = bySlug(slug);
  const aud = slug === "kids" || slug === "adults" ? slug : null;
  // hooks inside Hub / Course are fine: exactly one of them renders for a given URL
  if (aud) return <Hub aud={aud} />;
  if (course) return <Course c={course} />;
  if (!ready) return <main className="cp"><style>{css}</style><p className="cp-lead">Loading…</p></main>;
  return (
    <main className="cp"><style>{css}</style>
      <h1>Course not found</h1>
      <p className="cp-lead">We could not find that course. Browse <Link to="/courses/kids">kids courses</Link>, <Link to="/courses/adults">adult courses</Link> or <Link to="/offeredcourses">all courses and fees</Link>.</p>
    </main>
  );
}