"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { profile } from "@/data/profile";
import emailjs from '@emailjs/browser';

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
          'service_p09cgw8', // Service ID
          'template_ywmwiec', // Template ID
          form.current,
          'h36uF58lDHpgt9FYj' // Public Key
        )
        .then(
          (result) => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setTimeout(() => setIsSubmitted(false), 5000);
            e.currentTarget.reset();
          },
          (error) => {
            console.error(error.text);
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
      {/* Background elements */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px opacity-50"
        style={{
          background: "linear-gradient(90deg, transparent, var(--color-accent), transparent)",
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
              className="text-3xl lg:text-5xl font-black mb-6"
              style={{ color: "var(--color-text-primary)" }}
            >
              Let&apos;s Work Together!
            </h2>
            
            <p
              className="text-lg mb-10 leading-relaxed"
              style={{ color: "var(--color-text-secondary)" }}
            >
              I&apos;m currently open to new opportunities in IT Infrastructure, Systems Administration, Network Engineering, and Cloud technologies. Whether you want to discuss a role, a project, or just say hi, feel free to reach out!
            </p>
            
            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--color-bg-tertiary)", color: "var(--color-accent)" }}
                >
                  <Phone size={24} />
                </div>
                <div>
                  <div className="font-semibold" style={{ color: "var(--color-text-primary)" }}>Phone</div>
                  <div className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
                    <a href={`tel:${profile.phone}`} className="hover:underline transition-colors hover:text-blue-400">
                      {profile.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--color-bg-tertiary)", color: "var(--color-accent)" }}
                >
                  <Mail size={24} />
                </div>
                <div>
                  <div className="font-semibold" style={{ color: "var(--color-text-primary)" }}>Email</div>
                  <div className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
                    <a href={`mailto:${profile.email}`} className="hover:underline transition-colors hover:text-blue-400">
                      {profile.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "var(--color-bg-tertiary)", color: "var(--color-accent)" }}
                >
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="font-semibold" style={{ color: "var(--color-text-primary)" }}>Location</div>
                  <div className="text-sm mt-1" style={{ color: "var(--color-text-secondary)" }}>
                    {profile.location}
                  </div>
                </div>
              </div>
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
            <form ref={form} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium flex items-center gap-2" style={{ color: "var(--color-text-secondary)" }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="user_name"
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl outline-none transition-colors border"
                    style={{
                      background: "var(--color-bg-primary)",
                      borderColor: "var(--color-border)",
                      color: "var(--color-text-primary)",
                    }}
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium flex items-center gap-2" style={{ color: "var(--color-text-secondary)" }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="user_email"
                    required
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl outline-none transition-colors border"
                    style={{
                      background: "var(--color-bg-primary)",
                      borderColor: "var(--color-border)",
                      color: "var(--color-text-primary)",
                    }}
                  />
                </div>
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium flex items-center gap-2" style={{ color: "var(--color-text-secondary)" }}>
                  Phone Number (Optional)
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="user_phone"
                  placeholder="+94 XXX XXX XXX"
                  className="w-full px-4 py-3 rounded-xl outline-none transition-colors border"
                  style={{
                    background: "var(--color-bg-primary)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-text-primary)",
                  }}
                />
              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium flex items-center gap-2" style={{ color: "var(--color-text-secondary)" }}>
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  placeholder="Project Inquiry or Job Opportunity"
                  className="w-full px-4 py-3 rounded-xl outline-none transition-colors border"
                  style={{
                    background: "var(--color-bg-primary)",
                    borderColor: "var(--color-border)",
                    color: "var(--color-text-primary)",
                  }}
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium flex items-center gap-2" style={{ color: "var(--color-text-secondary)" }}>
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project or inquiry..."
                  className="w-full px-4 py-3 rounded-xl outline-none transition-colors border resize-none"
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
                  error ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20' : ''
                } disabled:opacity-70`}
                style={{
                  boxShadow: error ? 'none' : "var(--shadow-accent)",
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
