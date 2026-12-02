"use client";

import { useState } from "react";
import { CalendarDays, MapPin, Phone, Send } from "lucide-react";
import { PageTransition, ScrollReveal } from "@/components/Motion";
import contactStyles from "./contact.module.css";

const fields = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", required: true },
  { name: "phone", label: "Phone number", type: "tel", autoComplete: "tel" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", required: true, fullWidth: true },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);

  const updateField = (name, value) => {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setFeedback(null);
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!form.message.trim()) nextErrors.message = "Message is required.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setFeedback({ type: "error", text: "Please correct the highlighted fields." });
      return;
    }

    setFeedback({
      type: "notice",
      text: "This demo form did not send your message. Please use Call Now to reach the kitchen.",
    });
  };

  return (
    <PageTransition className={`inner-page ${contactStyles.page}`}>
      <section className={`container ${contactStyles.hero}`} aria-labelledby="contact-title">
        <span className={contactStyles.eyebrow}>WE&apos;D LOVE TO HEAR FROM YOU</span>
        <h1 id="contact-title">
          Let&apos;s Talk About <span>Good Food.</span>
        </h1>
        <p>Daily meals, monthly subscriptions and special events — we&apos;re here to help.</p>
      </section>

      <section className={`container ${contactStyles.layout}`} aria-label="Contact information and enquiry form">
        <ScrollReveal className={contactStyles.infoColumn}>
          <div className={contactStyles.infoIntro}>
            <span className={contactStyles.sectionLabel}>CONTACT DETAILS</span>
            <h2>We&apos;re here to help.</h2>
            <p>Have a question or planning something special? We&apos;d love to hear from you.</p>
          </div>

          <div className={contactStyles.detailsList}>
            <a className={contactStyles.infoCard} href="tel:+916381243416" aria-label="Call Cashion Cloud Kitchen at +91 63812 43416">
              <span className={contactStyles.iconWrap}><Phone size={21} aria-hidden="true" /></span>
              <span className={contactStyles.cardBody}>
                <span className={contactStyles.cardLabel}>Call the kitchen</span>
                <strong>+91 63812 43416</strong>
                <span className={contactStyles.cardHint}>Tap to call from your phone</span>
              </span>
            </a>

            <article className={contactStyles.infoCard}>
              <span className={contactStyles.iconWrap}><MapPin size={21} aria-hidden="true" /></span>
              <div className={contactStyles.cardBody}>
                <h3 className={contactStyles.cardLabel}>Visit us</h3>
                <address className={contactStyles.address}>
                  No: 45, 7th Cross, Thillai Nagar, Trichy, Tamil Nadu - 620 001
                </address>
              </div>
            </article>

            <article className={`${contactStyles.infoCard} ${contactStyles.eventCard}`}>
              <span className={contactStyles.iconWrap}><CalendarDays size={21} aria-hidden="true" /></span>
              <div className={contactStyles.cardBody}>
                <h3 className={contactStyles.cardLabel}>Function &amp; Event Orders</h3>
                <p className={contactStyles.cardDescription}>
                  Get in touch to discuss food for your functions and special events.
                </p>
              </div>
            </article>
          </div>

          <a className={`primary-button ${contactStyles.callButton}`} href="tel:+916381243416">
            <Phone size={18} aria-hidden="true" />
            Call Now
          </a>
        </ScrollReveal>

        <ScrollReveal className={contactStyles.formCard}>
          <div className={contactStyles.formHeader}>
            <span className={contactStyles.sectionLabel}>SEND AN ENQUIRY</span>
            <h2>Send Us a Message</h2>
            <p>Share a few details and we&apos;ll be ready to help.</p>
          </div>

          <p>
             For help, please call us at +91 6381243416.
          </p>

          <form className={contactStyles.form} onSubmit={submit} noValidate>
            <div className={contactStyles.fieldGrid}>
              {fields.map(({ name, label, type, autoComplete, required = false, fullWidth = false }) => {
                const errorId = `contact-${name}-error`;
                return (
                  <label
                    className={`${contactStyles.field} ${fullWidth ? contactStyles.fullWidth : ""}`}
                    htmlFor={`contact-${name}`}
                    key={name}
                  >
                    <span className={contactStyles.labelText}>
                      {label}{required && <span className={contactStyles.required} aria-hidden="true"> *</span>}
                    </span>
                    <input
                      autoComplete={autoComplete}
                      id={`contact-${name}`}
                      type={type}
                      value={form[name]}
                      required={required}
                      aria-invalid={Boolean(errors[name])}
                      aria-describedby={errors[name] ? errorId : undefined}
                      onChange={(event) => updateField(name, event.target.value)}
                    />
                    {errors[name] && <span className={contactStyles.fieldError} id={errorId}>{errors[name]}</span>}
                  </label>
                );
              })}

              <label className={`${contactStyles.field} ${contactStyles.fullWidth}`} htmlFor="contact-message">
                <span className={contactStyles.labelText}>
                  Message<span className={contactStyles.required} aria-hidden="true"> *</span>
                </span>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  required
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  onChange={(event) => updateField("message", event.target.value)}
                />
                {errors.message && <span className={contactStyles.fieldError} id="contact-message-error">{errors.message}</span>}
              </label>
            </div>

            <button className={`primary-button ${contactStyles.submitButton}`} type="submit">
              <Send size={17} aria-hidden="true" />
              Submit message
            </button>

            {feedback && (
              <p
                className={feedback.type === "error" ? contactStyles.feedbackError : contactStyles.feedbackNotice}
                role={feedback.type === "error" ? "alert" : "status"}
              >
                {feedback.text}
              </p>
            )}
          </form>
        </ScrollReveal>
      </section>
    </PageTransition>
  );
}
