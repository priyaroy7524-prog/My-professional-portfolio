"use client";
import { useState } from "react";
import { PROFILE } from "@/lib/data";
import Icon from "./Icons";
import PageHeading from "./PageHeading";
export default function ContactPage(){
  const [contactStatus,setContactStatus]=useState("");
  function sendEmail(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || ""),
      email = String(data.get("email") || ""),
      message = String(data.get("message") || "");
    const href =
      "mailto:" +
      PROFILE.email +
      "?subject=" +
      encodeURIComponent("Portfolio enquiry from " + name) +
      "&body=" +
      encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\n\n" + message,
      );
    window.location.href = href;
    setContactStatus(
      "Your email app should open with your message. Please send it there.",
    );
  }
  return (
        <section
          id="contact"
          className="section-shell section-space contact-section inner-page"
        >
          <PageHeading title="Get in touch" subtitle="Let's talk about your next opportunity or project." />
          <div className="contact-grid reveal">
            <div className="contact-copy">
              <h3 className="gradient-text">Let's talk.</h3>
              <p>
                Have an opportunity, a project, or a question about my work? I’d
                love to hear from you. Feel free to get in touch.
              </p>
              <a href={"mailto:" + PROFILE.email}>
                <Icon name="mail" />
                {PROFILE.email}
              </a>
              <a href={"tel:" + PROFILE.phoneHref}>
                <Icon name="phone" />
                {PROFILE.phone}
              </a>
              <a target="_blank" rel="noreferrer" href={PROFILE.github}>
                <Icon name="github" />
                {PROFILE.githubHandle}
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                <Icon name="linkedin" />
                LinkedIn
              </a>
              <a
                href={PROFILE.resume}
                download="Priya-Resume.pdf"
                className="contact-resume"
              >
                <Icon name="download" />
                Download Résumé
              </a>
            </div>
            <form className="contact-form" onSubmit={sendEmail}>
              <label htmlFor="name">Your Name</label>
              <input
                placeholder="Enter your name"
                id="name"
                name="name"
                autoComplete="name"
                required
                maxLength={100}
              />
              <label htmlFor="email">Your Email</label>
              <input
                placeholder="Enter your email"
                id="email"
                type="email"
                name="email"
                autoComplete="email"
                required
              />
              <label htmlFor="message">Write your message</label>
              <textarea
                id="message"
                name="message"
                required
                placeholder="Tell me about your project…"
                rows={5}
                maxLength={2000}
              />
              <button className="gradient-button" type="submit">
                Open email draft <Icon name="send" size={18} />
              </button>
              <p className="form-note" role="status">
                {contactStatus ||
                  "Opens your email app so you can review and send the message."}
              </p>
            </form>
          </div>
        </section>
  );
}
