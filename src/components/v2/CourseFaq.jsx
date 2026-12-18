import React from "react";
import { Link } from "react-router-dom";
import { SITE } from "../../config/siteConfig";

/**
 * Shared FAQ for every course page (course, kids hub, adults hub, all courses).
 * Answers are plain text inside <details>, so crawlers read them and visitors
 * can open and close them. faqNode() returns the matching FAQPage JSON-LD.
 */
export const generalFaq = (kids) => [
  { q: "Are the classes online or at a campus?", a: `All classes are live and online, so ${kids ? "children" : "students"} can join from home in Lahore or anywhere in Pakistan. You only need a computer or laptop and an internet connection.` },
  { q: "Will I get a certificate?", a: "Yes. Every course ends with a CodeBuild Academy certificate. Anyone can check it on our certificate verification page." },
  { q: "How do I enroll?", a: "Press the Enroll now button, or message us on WhatsApp with the course name. We will confirm the batch, timings and fee with you before you pay." },
  { q: "Can I ask questions before I join?", a: "Yes. Message us on WhatsApp or use the contact page and we will answer questions about the course, level and batch timings." },
  ...(kids ? [{ q: "What age is the kids program for?", a: "The kids courses are for children aged 6 to 16. If you are not sure which course fits your child, ask us and we will suggest one." }] : [{ q: "Do I need any experience to start?", a: "Most adult courses start from the basics, so beginners are welcome. If a course needs some background, we tell you before you enroll." }]),
];

export const hubFaq = (kids, n) => kids ? [
  { q: "Which kids courses does CodeBuild Academy offer?", a: `We offer ${n} courses for children aged 6 to 16: AI for Kids (three levels), Game Development, Web Development, Digital Marketing and Ethical Hacking for Kids.` },
  { q: "What is the best course for a beginner child?", a: "AI for Kids is the best starting point for most children. It needs no earlier experience, and children who finish it can continue to Level 2 and Level 3." },
] : [
  { q: "Which adult courses does CodeBuild Academy offer?", a: `We offer ${n} courses for learners aged 16 and above, including AI, AI Automation, Web Development, Programming, Game Development, Digital Marketing, Ethical Hacking, Blockchain and Microsoft Office.` },
  { q: "Which course should I start with?", a: "If you want a job-ready skill, Web Development or Programming is a common start. If you want to use AI at work, start with AI for Adults. Message us on WhatsApp and we will suggest one for your goal." },
];

export const allFaq = (kidsN, adultsN) => [
  { q: "How many courses does CodeBuild Academy offer?", a: `${kidsN + adultsN} courses in total: ${kidsN} for children aged 6 to 16 and ${adultsN} for adults. Every course has its own page with the fee, duration and topics.` },
  { q: "Where do I find the fee of a course?", a: "The fee is shown on each course page and in the table on this page. If a course shows Fee on WhatsApp, message us and we will share the current fee for the next batch." },
  { q: "Are CodeBuild Academy courses available outside Lahore?", a: "Yes. Classes are live online, so students from any city in Pakistan, and from other countries, can join." },
];

export const faqNode = (qa) => ({ "@type": "FAQPage", mainEntity: qa.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) });

const css = `
.cfq{margin:44px 0 10px}
.cfq h2{font-size:clamp(1.3rem,2.6vw,1.8rem);margin:0 0 14px;color:#fff}
.cfq details{border:1px solid rgba(255,255,255,.12);border-radius:12px;background:rgba(255,255,255,.03);margin-bottom:10px}
.cfq summary{cursor:pointer;list-style:none;padding:15px 44px 15px 18px;font-weight:700;font-size:1.02rem;color:#fff;position:relative}
.cfq summary::-webkit-details-marker{display:none}
.cfq summary:after{content:"+";position:absolute;right:18px;top:50%;transform:translateY(-50%);color:#ffa500;font-size:1.3rem;line-height:1}
.cfq details[open] summary:after{content:"\\2212"}
.cfq details[open]{border-color:rgba(255,165,0,.4)}
.cfq summary:focus-visible{outline:2px solid #ffa500;outline-offset:2px;border-radius:12px}
.cfq p{margin:0;padding:0 18px 16px;line-height:1.65;color:rgba(255,255,255,.85)}
.cfq-more{font-size:14px;margin-top:6px;color:rgba(255,255,255,.65)}
.cfq-more a{color:#ffa500}
`;

export function FaqBlock({ qa, title = "Frequently asked questions", id = "cfq-h" }) {
  return (
    <section className="cfq" aria-labelledby={id}>
      <style>{css}</style>
      <h2 id={id}>{title}</h2>
      {qa.map((x, i) => (
        <details key={x.q} open={i === 0}>
          <summary>{x.q}</summary>
          <p>{x.a}</p>
        </details>
      ))}
      <p className="cfq-more" style={{ padding: 0 }}>Still have a question? <a href={`https://wa.me/${(SITE && SITE.whatsapp) || ""}`} target="_blank" rel="noopener noreferrer">Ask us on WhatsApp</a> or visit the <Link to="/contactus">contact page</Link>.</p>
    </section>
  );
}
