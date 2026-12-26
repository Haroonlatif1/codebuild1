import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF, FaLinkedinIn, FaYoutube, FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope,
  FaChevronRight, FaVideo, FaCertificate, FaUserGraduate, FaArrowRight, FaHome, FaInfoCircle, FaPhone,
  FaNewspaper, FaQuestionCircle, FaShieldAlt, FaBolt, FaStore, FaBookOpen,
} from "react-icons/fa";
import { useCatalog, courseHref, hubHref } from "./v2/courseCatalog";
import { SITE } from "../config/siteConfig";
import { ORG } from "../config/entity";

/* ─── styles ──────────────────────────────────────────────────── */
const css = `
.cbf{position:relative;background:#06060d;color:rgba(255,255,255,.72);font-family:"Dosis",system-ui,sans-serif;margin:0;border-top:2px solid transparent;border-image:linear-gradient(90deg,transparent,#ffa500 30%,#7c3aed 70%,transparent) 1}
.cbf::before{content:"";position:absolute;inset:0;background:
  radial-gradient(600px 300px at 12% 0%,rgba(255,165,0,.10),transparent 70%),
  radial-gradient(500px 280px at 92% 100%,rgba(124,58,237,.12),transparent 70%),
  linear-gradient(rgba(255,255,255,.025) 1px,transparent 1px) 0 0/44px 44px,
  linear-gradient(90deg,rgba(255,255,255,.025) 1px,transparent 1px) 0 0/44px 44px;pointer-events:none}
.cbf a{color:inherit;text-decoration:none}
.cbf-in{position:relative;max-width:1180px;margin:0 auto;padding:0 20px}

/* call to action: plain band */
.cbf-cta{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px 24px;margin:40px 0 0;padding:22px 0;border-top:1px solid rgba(255,255,255,.1);border-bottom:1px solid rgba(255,255,255,.1)}
.cbf-cta h2{margin:0 0 2px;font-size:1.35rem;color:#fff;font-weight:700;line-height:1.25}
.cbf-cta p{margin:0;font-size:1rem;color:rgba(255,255,255,.65)}
.cbf-cta-btns{display:flex;flex-wrap:wrap;gap:10px}
.cbf-btn{display:inline-block;padding:11px 22px;border-radius:6px;font-weight:700;font-size:14px;border:1px solid rgba(255,255,255,.3);color:#fff!important;transition:background .2s,border-color .2s}
.cbf-btn:hover{border-color:#ffa500;background:rgba(255,165,0,.1)}
.cbf-btn.fill{background:#ffa500;border-color:#ffa500;color:#0a0a0f!important}
.cbf-btn.fill:hover{background:#ffb733;border-color:#ffb733}

/* grid */
.cbf-grid{display:grid;grid-template-columns:1.5fr 1fr 1fr 1fr 1.25fr;gap:34px;padding:36px 0 44px}
@media(max-width:1060px){.cbf-grid{grid-template-columns:repeat(3,1fr)}.cbf-brand{grid-column:1/-1}}
@media(max-width:640px){.cbf-grid{grid-template-columns:1fr 1fr;gap:28px 18px}.cbf-contact{grid-column:1/-1}}
@media(max-width:420px){.cbf-grid{grid-template-columns:1fr}}
.cbf .cbf-logo{display:inline-flex;align-items:center;gap:0;font-size:1.9rem;font-weight:700;letter-spacing:.04em;color:#fff;line-height:1}
.cbf-logo em{font-style:normal;color:#ffa500}
.cbf-tag{margin:14px 0 18px;font-size:1rem;line-height:1.6;max-width:36ch}
.cbf-badges{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 20px;padding:0;list-style:none}
.cbf-badges li{display:inline-flex;align-items:center;gap:7px;padding:6px 12px;border-radius:99px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.04);font-size:12.5px;font-weight:700;color:rgba(255,255,255,.85)}
.cbf-badges svg{color:#ffa500;font-size:12px}
.cbf-social{display:flex;gap:10px;margin:0;padding:0;list-style:none}
.cbf-social a{display:grid;place-items:center;width:42px;height:42px;border-radius:12px;border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.04);font-size:16px;color:#fff;transition:transform .2s,background .2s,border-color .2s,color .2s}
.cbf-social a:hover{transform:translateY(-3px);background:#ffa500;border-color:#ffa500;color:#0a0a0f}
.cbf-social a.wa:hover{background:#25d366;border-color:#25d366}

.cbf h3{display:flex;align-items:center;gap:10px;margin:4px 0 16px;font-size:12.5px;font-weight:800;letter-spacing:.2em;text-transform:uppercase;color:#fff}
.cbf h3::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(255,165,0,.5),transparent)}
.cbf-links{list-style:none;margin:0;padding:0;display:grid;gap:3px}
.cbf-links a{display:flex;align-items:center;gap:10px;padding:7px 0;font-size:1rem;color:rgba(255,255,255,.72);transition:color .2s,transform .2s}
.cbf-links a svg{flex:none;width:14px;color:#ffa500;opacity:.85;font-size:12px}
.cbf-links a .chev{font-size:9px;opacity:.5;transition:transform .2s,opacity .2s}
.cbf-links a:hover{color:#fff;transform:translateX(3px)}
.cbf-links a:hover .chev{opacity:1;transform:translateX(2px);color:#ffa500}
.cbf-links a.more{color:#ffa500;font-weight:700}

.cbf-contact address{font-style:normal;display:grid;gap:12px}
.cbf-row{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);transition:border-color .2s,background .2s;line-height:1.4}
.cbf-row:hover{border-color:rgba(255,165,0,.5);background:rgba(255,165,0,.06)}
.cbf-ico{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:rgba(255,165,0,.14);color:#ffa500;font-size:13px}
.cbf-row small{display:block;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.45);margin-bottom:1px}
.cbf-row span,.cbf-row b{font-weight:600;color:#fff;font-size:.98rem;word-break:break-word}

/* bottom bar */
.cbf-bar{position:relative;border-top:1px solid rgba(255,255,255,.09);background:rgba(0,0,0,.35)}
.cbf-bar .cbf-in{display:flex;flex-wrap:wrap;gap:10px 24px;align-items:center;justify-content:space-between;padding-top:18px;padding-bottom:18px}
.cbf-bar p{margin:0;font-size:14px}.cbf-bar p b{color:#ffa500;font-weight:700}
.cbf-bar nav{display:flex;flex-wrap:wrap;gap:6px 22px}
.cbf-bar nav a{font-size:14px;color:rgba(255,255,255,.65)}.cbf-bar nav a:hover{color:#ffa500}
.cbf a:focus-visible{outline:2px solid #ffa500;outline-offset:3px;border-radius:6px}
@media(prefers-reduced-motion:reduce){.cbf *{transition:none!important}}
`;

const socials = [
  { label: "Facebook", href: ORG.sameAs[0], Icon: FaFacebookF },
  { label: "LinkedIn", href: ORG.sameAs[1], Icon: FaLinkedinIn },
  { label: "YouTube", href: ORG.sameAs[2], Icon: FaYoutube },
  { label: "Instagram", href: ORG.sameAs[3], Icon: FaInstagram },
];

const company = [
  { label: "Home", to: "/", Icon: FaHome },
  { label: "About us", to: "/aboutus", Icon: FaInfoCircle },
  { label: "Contact us", to: "/contactus", Icon: FaPhone },
  { label: "Blog", to: "/blog", Icon: FaNewspaper },
  { label: "FAQs", to: "/courses", Icon: FaQuestionCircle },
  { label: "Verify a certificate", to: "/Certificate-verification", Icon: FaCertificate },
  { label: "Daily challenge", to: "/daily-challenge", Icon: FaBolt },
  { label: "Store", to: "/Products", Icon: FaStore },
];

const Footer = () => {
  const { MENU_KIDS: KIDS_COURSES, MENU_GROUPS: ADULT_GROUPS } = useCatalog();
  const adults = ADULT_GROUPS.flatMap((g) => g.courses).slice(0, 7);
  const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent("Hi CodeBuild Academy, I want to know about your courses.")}`;
  const year = new Date().getFullYear();

  return (
    <footer className="cbf">
      <style>{css}</style>

      <div className="cbf-in">

        <section className="cbf-cta" aria-label="Get started">
          <div>
            <h2>Ready to start learning?</h2>
            <p>Live online courses for kids and adults, with a certificate you can verify.</p>
          </div>
          <div className="cbf-cta-btns">
            <Link className="cbf-btn fill" to="/courses">Browse courses</Link>
            <a className="cbf-btn" href={wa} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a>
          </div>
        </section>

        <div className="cbf-grid">
          <div className="cbf-brand">
            <Link to="/" className="cbf-logo" aria-label="CodeBuild Academy home">Code<em>Build</em></Link>
            <p className="cbf-tag">An international IT training institute turning beginners into industry-ready professionals.</p>
            <ul className="cbf-badges" aria-label="Why CodeBuild">
              <li><FaVideo aria-hidden="true" /> Live online</li>
              <li><FaCertificate aria-hidden="true" /> Certificate included</li>
              <li><FaUserGraduate aria-hidden="true" /> Ages 6 to adult</li>
            </ul>
            <ul className="cbf-social" aria-label="CodeBuild Academy on social media">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}><a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`} title={label}><Icon aria-hidden="true" /></a></li>
              ))}
              <li><a className="wa" href={wa} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (opens in a new tab)" title="WhatsApp"><FaWhatsapp aria-hidden="true" /></a></li>
            </ul>
          </div>

          <nav aria-label="Kids courses">
            <h3>Kids courses</h3>
            <ul className="cbf-links">
              {KIDS_COURSES.slice(0, 7).map((c) => (
                <li key={c.slug}><Link to={courseHref(c)}><FaChevronRight className="chev" aria-hidden="true" />{c.menuName || c.name}</Link></li>
              ))}
              <li><Link className="more" to={hubHref("kids")}>All kids courses <FaArrowRight aria-hidden="true" /></Link></li>
            </ul>
          </nav>

          <nav aria-label="Adult courses">
            <h3>Adult courses</h3>
            <ul className="cbf-links">
              {adults.map((c) => (
                <li key={c.slug}><Link to={courseHref(c)}><FaChevronRight className="chev" aria-hidden="true" />{c.menuName || c.name}</Link></li>
              ))}
              <li><Link className="more" to={hubHref("adults")}>All adult courses <FaArrowRight aria-hidden="true" /></Link></li>
            </ul>
          </nav>

          <nav aria-label="Explore">
            <h3>Explore</h3>
            <ul className="cbf-links">
              {company.map(({ label, to, Icon }) => (
                <li key={label}><Link to={to}><Icon aria-hidden="true" />{label}</Link></li>
              ))}
            </ul>
          </nav>

          <div className="cbf-contact">
            <h3>Get in touch</h3>
            <address>
              <div className="cbf-row"><span className="cbf-ico"><FaMapMarkerAlt aria-hidden="true" /></span><div><small>Visit us</small><span>Ravi Block, Iqbal Town, Lahore, Pakistan</span></div></div>
              <a className="cbf-row" href="tel:+923284452954"><span className="cbf-ico"><FaPhoneAlt aria-hidden="true" /></span><div><small>Call</small><b>0328-4452954</b></div></a>
              <a className="cbf-row" href={wa} target="_blank" rel="noopener noreferrer"><span className="cbf-ico"><FaWhatsapp aria-hidden="true" /></span><div><small>WhatsApp</small><b>Chat with us</b></div></a>
              <a className="cbf-row" href={`mailto:${ORG.email}`}><span className="cbf-ico"><FaEnvelope aria-hidden="true" /></span><div><small>Email</small><b>{ORG.email}</b></div></a>
            </address>
          </div>
        </div>
      </div>

      <div className="cbf-bar">
        <div className="cbf-in">
          <p>© {year} <b>CodeBuild Academy</b>. All rights reserved. Lahore, Pakistan.</p>
          <nav aria-label="Legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms of Use</Link>
            <Link to="/privacy-policy#cookies">Cookies</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};

export default Footer;