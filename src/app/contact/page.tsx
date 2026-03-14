import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Ravee Nepal regarding writing, dialogue, and institutional analysis."
};

export default function ContactPage() {
  return (
    <section className="contact-page">
      <h1>Contact</h1>
      <p>
        For correspondence, publication inquiries, or conversations around law, governance, institutions,
        and AI systems, reach out through the channels below.
      </p>
      <div className="contact-list">
        <p>
          Email: <a href="mailto:hello@raveenepal.com">hello@raveenepal.com</a>
        </p>
        <p>
          X: <a href="#">@raveenepal</a>
        </p>
        <p>
          LinkedIn: <a href="#">Ravee Nepal</a>
        </p>
      </div>
      <p className="muted">Response times vary. Thoughtful messages are always welcome.</p>
    </section>
  );
}
