import React from "react";
import { Link } from "react-router-dom";
import LegalPage, { Contact } from "./LegalPage";
import { KIDS_OFFER } from "../../config/siteConfig";
import { SITE_URL } from "../../config/entity";

// Bump this date whenever you change the terms text.
const UPDATED = "2026-12-22";
const verifyH = (KIDS_OFFER && KIDS_OFFER.verifyHours) || 12;
const refundN = (KIDS_OFFER && KIDS_OFFER.refundAfterClasses) || 2;

const sections = [
  { id: "agreement", title: "Agreement and who can use our services", body: (<>
    <p>By using {SITE_URL.replace("https://", "")} or joining a CodeBuild Academy course, you accept these terms. If you do not agree, please do not use the site or enroll. You must be 18 or older to enroll yourself. If you are younger, a parent or guardian must enroll you and accept these terms for you.</p>
  </>) },
  { id: "courses", title: "Our courses and classes", body: (<>
    <ul>
      <li>Courses are taught as <b>live online classes</b>. You need a computer or laptop, a steady internet connection and the apps we tell you to install.</li>
      <li>Each course page shows the topics, duration and fee. We may update a syllabus to keep it current, and we may change batch timings, instructors or class links with notice.</li>
      <li>If we must cancel or move a class, we will tell you and arrange a make-up class or another fair solution.</li>
    </ul>
  </>) },
  { id: "enrollment", title: "Enrollment and fees", body: (<>
    <ul>
      <li>The fee is shown in Pakistani rupees (PKR) on each course page. A course that says "Fee on WhatsApp" has a fee we share when you contact us.</li>
      <li>Pay by bank transfer, JazzCash or Easypaisa using the details on the enrollment page, then upload your payment screenshot.</li>
      <li>Your seat is confirmed after we check your payment. For the AI for Kids offer, we check payments within {verifyH} hours.</li>
      <li>Offers and discounts last for the time shown and may end without notice. The fee you paid is the fee for your batch.</li>
    </ul>
  </>) },
  { id: "refunds", title: "Refunds", body: (<>
    <div className="lg-box"><b>AI for Kids:</b> the course is 100% refundable after {refundN} classes if you do not find it useful. Contact us after those classes and we will refund your payment.</div>
    <p>For other courses, we share the refund terms with you before you pay. If you are unsure, ask us on WhatsApp first. If you were charged by mistake or a class batch does not start, we will refund you in full.</p>
    <p>To ask for a refund, email <a href="mailto:contact@codebuildacademy.com">contact@codebuildacademy.com</a> or message us on WhatsApp with your name and the course. Approved refunds are sent back by the same method you used to pay.</p>
  </>) },
  { id: "certificates", title: "Certificates", body: (<>
    <p>We issue a CodeBuild Academy certificate when you complete a course and meet its requirements, such as attendance and projects. Anyone can check a certificate on our <Link to="/Certificate-verification">certificate verification page</Link>. We may cancel a certificate that was given by mistake or obtained through cheating or false information.</p>
  </>) },
  { id: "conduct", title: "Student conduct", body: (<>
    <p>Please be respectful in classes and chats. You agree not to:</p>
    <ul>
      <li>harass, insult or threaten other students or staff,</li>
      <li>share your class link or login with people who have not enrolled,</li>
      <li>cheat in tests, challenges or competitions,</li>
      <li>use what you learn, especially in ethical hacking and security courses, to attack systems or accounts you do not own or have permission to test,</li>
      <li>upload harmful files or try to break into our website.</li>
    </ul>
    <p>We may remove a student who breaks these rules. Refunds in that case are decided case by case.</p>
  </>) },
  { id: "kids", title: "Kids courses", body: (<>
    <p>Kids courses are for children aged 6 to 16. A parent or guardian is responsible for the child's device, internet use and supervision at home during class, and for the enrollment information they give us. Please contact us if you have a concern about your child's safety or experience.</p>
  </>) },
  { id: "ip", title: "Course material and your work", body: (<>
    <p>All course material, videos, slides, exercises and the CodeBuild name and logo belong to CodeBuild Academy or its licensors. You may use them for your own learning. You may not copy, record, sell or share them without our written permission.</p>
    <p>The projects you create stay yours. We may show a student's project or testimonial only with the student's permission.</p>
  </>) },
  { id: "store", title: "Store and digital products", body: (<>
    <p>Products in our store are digital or service items unless the page says otherwise. The product page explains what you get and how it is delivered. Contact us within a few days if something does not work as described and we will fix it or refund you.</p>
  </>) },
  { id: "website", title: "Using our website", body: (<>
    <p>Please use the site lawfully. Do not copy it in bulk, interfere with how it works, or try to access admin areas or other people's data. Some features, such as AI helpers and practice tools, give general suggestions that may be wrong, so check important information yourself.</p>
  </>) },
  { id: "no-guarantee", title: "No guarantee of jobs or income", body: (<>
    <p>We teach practical skills, but results depend on your effort and the job market. We do not guarantee a job, a salary or a business result from any course.</p>
  </>) },
  { id: "liability", title: "Limits of our responsibility", body: (<>
    <p>We work hard to provide a reliable service, but the site and classes depend on the internet and third-party tools that can fail. To the extent the law allows, CodeBuild Academy is not responsible for indirect losses or for problems caused by things outside our control. Our total responsibility to you for any claim is limited to the fee you paid for the course involved. Nothing in these terms removes rights you have under the law.</p>
  </>) },
  { id: "privacy", title: "Your privacy", body: (<>
    <p>How we handle your personal information is explained in our <Link to="/privacy-policy">Privacy Policy</Link>.</p>
  </>) },
  { id: "changes", title: "Changes to these terms", body: (<>
    <p>We may update these terms from time to time. The date at the top shows the latest version. If you keep using the site or your course after a change, you accept the new terms. We will tell enrolled students about important changes.</p>
  </>) },
  { id: "law", title: "Governing law", body: (<>
    <p>These terms are governed by the laws of Pakistan. We hope to settle any problem by talking first. If we cannot, the courts of Lahore, Pakistan will handle it.</p>
  </>) },
  { id: "contact", title: "Contact us", body: (<>
    <p>Questions about these terms? Get in touch:</p>
    <Contact />
  </>) },
];

export default function Terms() {
  return (
    <LegalPage
      path="/terms"
      title="Terms of Use"
      seoTitle="Terms of Use and Refund Policy | CodeBuild Academy"
      description="The terms for using CodeBuild Academy: online classes, enrollment and fees, refunds, certificates, student conduct, kids courses and privacy."
      kicker="CodeBuild Academy"
      intro="These terms explain how our website and live online courses work, what you can expect from us and what we ask from students and parents."
      updated={UPDATED}
      key_points={[
        "All courses are live online and end with a CodeBuild Academy certificate you can verify.",
        "Pay by bank, JazzCash or Easypaisa. Your seat is confirmed once we check your payment.",
        `AI for Kids is 100% refundable after ${refundN} classes if you do not find it useful.`,
        "Parents or guardians enroll and supervise children aged 6 to 16.",
        "We do not guarantee a job or income. Your results depend on your effort.",
      ]}
      sections={sections}
      other={{ to: "/privacy-policy", label: "Read the Privacy Policy" }}
    />
  );
}