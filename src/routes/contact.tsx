import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
export const Route = createFileRoute("/contact")({ component: Contact });
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="content-page contact-page">
      <p className="eyebrow">WE’D LOVE TO HEAR FROM YOU</p>
      <h1>
        Let’s talk coffee<span className="title-period">.</span>
      </h1>
      <p className="page-lede">
        Questions, a brewing thought, or just a hello? Leave a note below. This sample form stays in
        your browser and does not send messages.
      </p>
      <div className="contact-layout">
        <div className="contact-details">
          <a href="mailto:hello@araku.coffee">
            <Mail /> hello@araku.coffee <ArrowRight size={15} />
          </a>
          <p>
            <MessageCircle /> WhatsApp details will be added when the business contact is confirmed.
          </p>
        </div>
        <form
          className="checkout-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (e.currentTarget.reportValidity()) setSent(true);
          }}
        >
          <label>
            Your name
            <input required placeholder="Your name" />
          </label>
          <label>
            Email address
            <input required type="email" placeholder="you@example.com" />
          </label>
          <label>
            Your message
            <textarea required rows={5} placeholder="Tell us what’s on your mind" />
          </label>
          <button className="button button-dark">
            {sent ? "Message saved in this demo ✓" : "Send a note"}
            <ArrowRight size={16} />
          </button>
          <p className="sample-note">Frontend preview only. Your message is not sent.</p>
        </form>
      </div>
    </section>
  );
}
