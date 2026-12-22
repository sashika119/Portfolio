"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, Download } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "@/components/icons";
import { profile } from "@/data/profile";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(false);
  const form = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(false);

    if (form.current) {
      emailjs
        .sendForm(
          "service_p09cgw8", // Service ID
          "template_ywmwiec", // Template ID
          form.current,
          "h36uF58lDHpgt9FYj" // Public Key
        )
        .then(
          () => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            if (form.current) form.current.reset();
            setTimeout(() => setIsSubmitted(false), 5000);
          },
          (err) => {
            console.error(err.text);
            setIsSubmitting(false);
            setError(true);
            setTimeout(() => setError(false), 5000);
          }
        );
    }
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-32 relative overflow-hidden"
      style={{
        background: "var(--color-bg-secondary)",
        borderTop: "1px solid var(--color-border)",
      }}
    >
      {/* Accent line */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px opacity-50"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
        }}
      />

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left Column: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2
              className="text-3xl lg:text-4xl font-black mb-6"
              style={{ color: "var(--color-text-primary)" }}
            >
              Get in Touch
            </h2>

            <p
              className="text-base lg:text-lg mb-10 leading-relaxed"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Connect with {profile.name} ({profile.alternateName}) for
              opportunities in IT Support, Systems Administration, Network
              Infrastructure, and Software Engineering. Feel free to reach out
              to discuss a role, a project, or a collaboration.
            </p>

            <div className="space-y-6 mb-10">
              {/* Email */}
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "var(--color-bg-tertiary)",
                    color: "var(--color-accent)",
                  }}
                >
                  <Mail size={20} />
                </div>
                <div>
                  <div
                    className="font-semibold text-sm"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    Email
                  </div>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm transition-colors"
                    style={{ color: "var(--color-text-secondary)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "var(--color-accent)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color =
                        "var(--color-text-secondary)";
                    }}
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "var(--color-bg-tertiary)",
                    color: "var(--color-accent)",
                  }}
                >
                  <Phone size={20} />
                </div>
                <div>
                  <div
                    className="font-semibold text-sm"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    Phone
                  </div>
                  <a
                    href={`tel:${profile.phone}`}
                    className="text-sm transition-colors"
                    style={{ color: "var(--color-text-secondary)" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = "var(--color-accent)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color =
                        "var(--color-text-secondary)";
                    }}
                  >
                    {profile.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "var(--color-bg-tertiary)",
                    color: "var(--color-accent)",
                  }}
                >
                  <MapPin size={20} />
                </div>
                <div>
                  <div
                    className="font-semibold text-sm"
                    style={{ color: "var(--color-text-primary)" }}
                  >
                    Location
                  </div>
                  <div
                    className="text-sm"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    {profile.location}
                  </div>
                </div>
              </div>
            </div>

            {/* Social & CV Links */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
                style={{
                  background: "var(--color-bg-tertiary)",
                  color: "var(--color-text-secondary)",
                  border: "1px solid var(--color-border)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor =
                    "var(--color-accent-border)";
                  e.currentTarget.style.color = "var(--color-accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-border)";
                  e.currentTarget.style.color = "var(--color-text-secondary)";
                }}
              >
                <LinkedinIcon size={16} />
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
                style={{
                  background: "var(--color-bg-tertiary)",
                  color: "var(--color-text-secondary)",
                  border: "1px solid var(--color-border)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor =
                    "var(--color-accent-border)";
                  e.currentTarget.style.color = "var(--color-accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-border)";
                  e.currentTarget.style.color = "var(--color-text-secondary)";
                }}
              >
                <GithubIcon size={16} />
                GitHub
              </a>
              <a
                href={profile.cvPath}
                download="Sashika-Chandrasekara-CV.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all"
                style={{
                  background: "var(--color-accent-subtle)",
                  color: "var(--color-accent)",
                  border: "1px solid var(--color-accent-border)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--color-accent)";
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background =
                    "var(--color-accent-subtle)";
                  e.currentTarget.style.color = "var(--color-accent)";
                }}
              >
                <Download size={16} />
                Download CV
              </a>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="p-6 sm:p-8 rounded-2xl relative"
            style={{
              background: "var(--color-bg-tertiary)",
              border: "1px solid var(--color-border)",
            }}
          >
            <form ref={form} onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-sm font-medium"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="contact-name"
                    name="user_name"
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl outline-none transition-all border"
                    style={{
                      background: "var(--color-bg-primary)",
                      borderColor: "var(--color-border)",
                      color: "var(--color-text-primary)",
                    }}
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-sm font-medium"
                    style={{ color: "var(--color-text-secondary)" }}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="contact-email"
                    name="user_email"
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl outline-none transition-all border"
                    style={{
                      background: "var(--color-bg-primary)",
                      borderColor: "var(--color-border)",
                      color: "var(--color-text-primary)",
                    }}
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="text-sm font-medium"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="contact-subject"
                  name="subject"
                  required
                  placeholder="Job Opportunity / Project Inquiry"
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all border"
                  style={{
                    background: "var(--color-bg-primary)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-text-primary)",
                  }}
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-sm font-medium"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about the opportunity or inquiry..."
                  className="w-full px-4 py-3 rounded-xl outline-none transition-all border resize-none"
                  style={{
                    background: "var(--color-bg-primary)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-text-primary)",
                  }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || isSubmitted}
                className={`btn-primary w-full justify-center px-6 py-4 rounded-xl flex items-center gap-2 transition-all ${
                  error
                    ? "bg-red-500/10 text-red-500 hover:bg-red-500/20"
                    : ""
                } disabled:opacity-70`}
                style={{
                  boxShadow: error ? "none" : "var(--shadow-accent)",
                }}
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : isSubmitted ? (
                  <span className="flex items-center gap-2">
                    <Send size={18} />
                    Message Sent Successfully!
                  </span>
                ) : error ? (
                  <span className="flex items-center gap-2">
                    Error Sending. Try Again.
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Send size={18} />
                    Send Message
                  </span>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
