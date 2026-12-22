import React from "react";
import { Link } from "react-router-dom";
import LegalPage, { Contact } from "./v2/LegalPage";
import { SITE_URL } from "../config/entity";

// Bump this date whenever you change the policy text.
const UPDATED = "2026-12-22";

const sections = [
  { id: "who-we-are", title: "Who we are", body: (<>
    <p>CodeBuild Academy is an IT training institute based in Lahore, Pakistan. We teach live online courses to children and adults in Pakistan and other countries. We are responsible for the personal data described on this page, which covers <a href={SITE_URL}>{SITE_URL.replace("https://", "")}</a> and the services we run through it.</p>
  </>) },
  { id: "data-we-collect", title: "What information we collect", body: (<>
    <h3>Information you give us</h3>
    <ul>
      <li><b>Enrollment and demo forms:</b> name, email, phone or WhatsApp number, city and country, the course and batch you choose. For kids courses, we also ask for the child's name and age and a parent or guardian's contact details.</li>
      <li><b>Payment proof:</b> a screenshot of your bank, JazzCash or Easypaisa transfer, so we can confirm your payment.</li>
      <li><b>Messages:</b> what you send through the contact form, email or WhatsApp.</li>
      <li><b>Store orders:</b> name, contact and delivery details for digital products you buy from our store.</li>
      <li><b>Reviews, competitions and challenges:</b> anything you choose to submit, such as a testimonial, a video review or a competition entry.</li>
      <li><b>Certificate checks:</b> the certificate number you type into our verification page.</li>
    </ul>
    <h3>Information we collect automatically</h3>
    <ul>
      <li>Device and browser type, pages you view, and the approximate location of your internet connection.</li>
      <li>Small files stored in your browser (see <a href="#cookies">Cookies</a>).</li>
    </ul>
    <h3>Information from your learning</h3>
    <ul><li>Attendance, practice and assessment results, and progress in a course.</li></ul>
    <p>We do not collect card numbers. See <a href="#payments">Payments</a>.</p>
  </>) },
  { id: "how-we-use", title: "How we use your information", body: (<>
    <table className="lg-tbl">
      <thead><tr><th>What we do</th><th>Why we are allowed to</th></tr></thead>
      <tbody>
        <tr><td>Enroll you, confirm payment, run classes and issue certificates</td><td>It is needed to provide the course you asked for</td></tr>
        <tr><td>Answer your questions and send class timings and joining links</td><td>It is needed for your enrollment, or you asked us to</td></tr>
        <tr><td>Show student testimonials, results or photos</td><td>You gave us permission</td></tr>
        <tr><td>Keep the site secure and improve our courses and pages</td><td>It is in our legitimate interest to run a safe, useful service</td></tr>
        <tr><td>Keep records, such as for certificate verification</td><td>Legal and business record keeping</td></tr>
      </tbody>
    </table>
    <p>We send messages about your own course and enrollment. We only send marketing or offers if you agree, and you can ask us to stop at any time.</p>
  </>) },
  { id: "children", title: "Children's privacy", body: (<>
    <p>Our kids courses are for children aged 6 to 16. A parent or guardian should complete the enrollment, and we ask for their contact details. We use a child's information only to run the course, keep in touch with the parent and issue the certificate. We do not use children's data for advertising.</p>
    <p>If you are a parent and want to see, correct or delete your child's information, <a href="#contact">contact us</a> and we will help.</p>
  </>) },
  { id: "payments", title: "Payments", body: (<>
    <p>You pay by bank transfer, JazzCash or Easypaisa and send us a screenshot as proof. We do not ask for or store debit or credit card numbers on this website. Your bank or wallet provider handles your payment details under its own privacy policy. We keep the payment screenshot only to confirm and record your enrollment.</p>
  </>) },
  { id: "sharing", title: "Who we share information with", body: (<>
    <p>We do not sell your personal information. We share it only with:</p>
    <ul>
      <li><b>Service providers</b> that help us run the site and classes, such as our website hosting and database provider, messaging apps like WhatsApp, and video tools like YouTube. They may only use your data to provide their service to us.</li>
      <li><b>Instructors and staff</b> who need it to teach you or support you.</li>
      <li><b>Authorities</b>, if the law requires it or to protect our rights and the safety of others.</li>
    </ul>
    <p>We show a student's name, photo, video or review publicly only with their permission (or a parent's permission for a child).</p>
  </>) },
  { id: "cookies", title: "Cookies and similar technologies", body: (<>
    <p>Cookies and browser storage are small pieces of data saved on your device. We use them for:</p>
    <ul>
      <li><b>Essential things:</b> keeping an admin or student login active and remembering that you already saw a pop-up.</li>
      <li><b>Preferences:</b> such as your chosen language on testimonials.</li>
      <li><b>Understanding use:</b> if we use analytics tools, they give us combined figures about visits and popular pages, not your identity.</li>
    </ul>
    <p>Videos from YouTube load only after you press play. When they do, YouTube may set its own cookies. You can block or delete cookies in your browser settings. Some parts of the site may not work without essential ones.</p>
  </>) },
  { id: "transfers", title: "Where your data is stored", body: (<>
    <p>Our providers may store data on servers in other countries. Where we send data outside your country, we choose providers that protect it and we share only what is needed.</p>
  </>) },
  { id: "retention", title: "How long we keep it", body: (<>
    <p>We keep enrollment, payment and certificate records for as long as needed to run your course, to verify your certificate in the future, and to meet legal and accounting needs. Enquiry messages are kept for a reasonable time and then deleted. You can ask us to delete your data sooner, and we will, unless we must keep it by law or to prove a certificate.</p>
  </>) },
  { id: "security", title: "How we protect it", body: (<>
    <p>The website uses an encrypted connection (HTTPS). Access to student records is limited to staff who need it, and admin areas need a login. No online service is completely secure, so please use a strong password and tell us at once if you think your account was misused.</p>
  </>) },
  { id: "your-rights", title: "Your choices and rights", body: (<>
    <p>You can ask us to:</p>
    <ul>
      <li>show you the personal data we hold about you,</li>
      <li>correct data that is wrong,</li>
      <li>delete your data,</li>
      <li>limit or stop how we use it, or send it to you in a usable format,</li>
      <li>stop marketing messages, and withdraw any permission you gave.</li>
    </ul>
    <p>If you live in Ireland or the European Economic Area, these rights come from the GDPR, and you may also complain to your local data protection authority. Write to us and we will reply as soon as we can, usually within 30 days.</p>
  </>) },
  { id: "links", title: "Other websites", body: (<>
    <p>Our site links to places we do not control, such as Facebook, LinkedIn, YouTube, Instagram and WhatsApp. Their privacy practices are their own, so please read their policies.</p>
  </>) },
  { id: "changes", title: "Changes to this policy", body: (<>
    <p>If we change this policy we will update the date at the top of this page. For big changes we will also tell enrolled students.</p>
  </>) },
  { id: "contact", title: "Contact us about privacy", body: (<>
    <p>Questions or requests about your data? Reach us here:</p>
    <Contact />
  </>) },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      path="/privacy-policy"
      title="Privacy Policy"
      seoTitle="Privacy Policy | CodeBuild Academy"
      description="How CodeBuild Academy collects, uses and protects your information, including enrollment, payment proof, children's data, cookies and your rights."
      kicker="CodeBuild Academy"
      intro="This page explains in plain language what information we collect when you visit our website or join a course, why we collect it, and the choices you have."
      updated={UPDATED}
      key_points={[
        "We collect only what we need to enroll you, teach you and issue your certificate.",
        "We never sell your personal information.",
        "We do not store card numbers. You pay by bank or wallet transfer and send us proof.",
        "For kids courses, a parent or guardian enrolls the child and can ask us to show or delete the child's data.",
        "You can ask to see, correct or delete your data at any time by email.",
      ]}
      sections={sections}
      other={{ to: "/terms", label: "Read the Terms of Use" }}
    />
  );
}