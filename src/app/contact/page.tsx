import type { Metadata } from "next";
import { ContactIllustration } from "@/components/illustrations";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with the FoosLife team. Submit tactical breakdowns, match reports, partnership inquiries, or feedback.",
};

export default function ContactPage() {
  return (
    <div className="container container--wide">
      <section className="featured-section">
        <span className="section-label">Get in Touch</span>
        <h1 className="section-title">Contact Us</h1>
        <p style={{ color: "var(--muted)", marginBottom: "2rem", maxWidth: "640px" }}>
          Whether you want to submit a tactical breakdown from your coaching
          sessions, share a match report from your local league, discuss a
          partnership or sponsorship opportunity, or simply connect with
          fellow foosball enthusiasts — we&apos;d love to hear from you. Our
          editorial team reviews every submission and typically responds
          within 48 hours.
        </p>

        <div className="contact-layout">
          <ContactForm />
          <ContactIllustration />
        </div>
      </section>
    </div>
  );
}
