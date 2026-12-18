import React, { useEffect, useRef, useState } from "react";
import "./css/cubecomponent.css";
import { REVIEWS as testimonials, REVIEW_LANGS as LANGS } from "../config/entity"; // same text + translations feed the Review schema on the home page

const FONT_HREF = "https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;500&family=Noto+Naskh+Arabic:wght@400;500&display=swap";
const RTL_FONT = '"Noto Naskh Arabic","Noto Nastaliq Urdu","Segoe UI",Tahoma,serif';
const UR_FONT = '"Noto Nastaliq Urdu","Jameel Noori Nastaleeq","Noto Naskh Arabic","Segoe UI",serif';

/* Small visual polish on top of cubecomponent.css (same layout, same hover effect). */
const css = `
.abc .visually-hidden{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;padding:0!important;overflow:hidden!important;clip:rect(0,0,0,0)!important;white-space:nowrap!important;border:0!important}
.abc .card{height:340px;border-radius:18px;background-color:rgba(255,255,255,.05);box-shadow:inset 0 0 0 1px rgba(255,255,255,.09)}
.abc .card:hover{box-shadow:0 14px 30px rgba(0,0,0,.28)}
.abc .card:focus-visible{outline:3px solid #ffa500;outline-offset:-3px}
.abc .card-number{color:#ffa500;font-weight:300}
.abc .card .rv-langs{pointer-events:auto;z-index:100;display:flex;gap:6px;margin-top:10px}
.abc .card .rv-langs button{flex:none;min-width:34px;padding:3px 9px;border-radius:999px;border:1px solid rgba(255,165,0,.5);background:rgba(255,165,0,.1);color:#ffa500;cursor:pointer;font:600 12px/1.5 "Dosis",system-ui,sans-serif;transition:background .2s,color .2s}
.abc .card .rv-langs button[lang^="ur"],.abc .card .rv-langs button[lang^="ar"]{font-family:${RTL_FONT};font-size:13px}
.abc .card .rv-langs button:hover,.abc .card .rv-langs button:focus-visible{background:#ffa500;color:#1a1200}
.abc .card .rv-langs button:focus-visible{outline:2px solid #fff;outline-offset:2px}
.abc .card .rv-langs button[aria-pressed="true"]{background:#ffa500;color:#1a1200}
.abc .card .text[dir="rtl"]{direction:rtl;text-align:right;letter-spacing:0;line-height:2}
.abc .card .text[lang^="ur"]{font-family:${UR_FONT};line-height:2.2}
.abc .card .text[lang^="ar"]{font-family:${RTL_FONT}}
@media(prefers-reduced-motion:reduce){.abc .card .rv-langs button{transition:none}}
`;

const InteractiveCards = () => {
  const cursorContainer = useRef(null);
  const cursor = useRef(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [langs, setLangs] = useState({});            // per card: "en" | "ur" | "ar" | "ga"
  const textRefs = useRef([]);
  const fontLoaded = useRef(false);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const { pageX: x, pageY: y } = event;
      if (cursorContainer.current) {
        cursorContainer.current.style.transform = `translate(${x}px, ${y}px) scale(1)`;
      }
    };
    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const startScroll = (index) => {
    // Only start scrolling if text is long (150+ chars)
    const textElement = textRefs.current[index];
    if (textElement && textElement.textContent.length > 150) {
      textElement.style.animation = 'none';
      void textElement.offsetWidth; // Trigger reflow
      textElement.style.animation = 'scrollText 10s linear forwards';
    }
  };

  const handleCardMouseOver = (index, name) => {
    setHoveredCard({ index, name });
    if (cursor.current) {
      cursor.current.style.backgroundColor = `var(--animate${index + 1})`;
    }
    startScroll(index);
  };

  const handleCardMouseOut = (e) => {
    if (e && e.currentTarget && e.relatedTarget && e.currentTarget.contains(e.relatedTarget)) return;   // moving onto a language button
    setHoveredCard(null);
    if (cursor.current) {
      cursor.current.style.backgroundColor = "var(--initial)";
    }
    textRefs.current.forEach(el => { if (el) el.style.animation = 'none'; });
  };

  const pick = (index, key) => {
    if (key !== "en" && !fontLoaded.current) {          // Urdu/Arabic fonts are fetched only when first needed
      fontLoaded.current = true;
      const l = document.createElement("link"); l.rel = "stylesheet"; l.href = FONT_HREF; document.head.appendChild(l);
    }
    setLangs(s => ({ ...s, [index]: key }));
    setTimeout(() => startScroll(index), 30);
  };

  return (
    <section aria-labelledby="reviews-heading">
      <style>{css}</style>
      {/* original heading, unchanged in look: an h2 using Bootstrap's .h1 size, so the page keeps a single h1 */}
      <div><h2 id="reviews-heading" className="h1 text-center mt-5 mb-5" style={{fontFamily: "Dosis, sans-serif", color:"white"}}>What Codebuilders say about us</h2></div>
      <div className="interactive-container abc container">

        <div className="content">

          <div className="cards">
            {testimonials.map((item, index) => {
              const cur = LANGS.find(l => l.key === (langs[index] || "en")) || LANGS[0];
              const body = cur.key === "en" ? item.text : (item.tr && item.tr[cur.key]) || item.text;
              return (
                <div
                  className={`card ${body.length > 150 ? 'long-text' : ''}`}
                  key={index}
                  role="group"
                  tabIndex={0}
                  onMouseOver={() => handleCardMouseOver(index, item.name)}
                  onMouseOut={handleCardMouseOut}
                  onFocus={() => handleCardMouseOver(index, item.name)}
                  onBlur={handleCardMouseOut}
                  aria-label={`Testimonial ${index + 1} of ${testimonials.length}, by ${item.name}`}
                >
                  <div className="inner-shadow">
                    <div className="cursor-blur-wrapper">
                      <div className="cursor-blur"></div>
                    </div>
                  </div>
                  <div
                    className="card-number"
                    style={{ fontSize: hoveredCard?.index === index ? '30px' : '70px', fontFamily: "revert", lineHeight: 1.2 }}
                    aria-hidden="true"
                  >
                    {hoveredCard?.index === index ? item.name : index + 1}
                  </div>
                  {/* the name used to appear only on hover; this keeps it in the page text for crawlers and screen readers */}
                  <span className="visually-hidden">Review by {item.name}: </span>
                  <div className="text-container">
                    <p
                      className="text"
                      ref={el => textRefs.current[index] = el}
                      data-length={body.length}
                      lang={cur.code}
                      dir={cur.dir}
                    >
                      {body}
                    </p>
                    {/* every other language stays in the page text (hidden from view, not from crawlers or screen readers) */}
                    {LANGS.filter(l => l.key !== cur.key).map(l => {
                      const t = l.key === "en" ? item.text : item.tr && item.tr[l.key];
                      return t ? <span className="visually-hidden" key={l.key} lang={l.code} dir={l.dir}>{t}</span> : null;
                    })}
                  </div>
                  <div className="rv-langs" role="group" aria-label="Review language">
                    {LANGS.map(l => (
                      <button key={l.key} type="button" lang={l.code} aria-pressed={cur.key === l.key} aria-label={`Read this review in ${l.label}`} title={l.label} onClick={() => pick(index, l.key)}>
                        {l.short}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="cursor-container" ref={cursorContainer} aria-hidden="true">
          <div className="cursor" ref={cursor}></div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveCards;