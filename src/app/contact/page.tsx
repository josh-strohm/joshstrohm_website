"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Linkedin, MapPin, Clock, ArrowRight, Check, Twitter } from "lucide-react";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[var(--bg-primary)]">
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--accent-primary)]/5 via-transparent to-transparent" />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/3 left-1/4 w-80 h-80 bg-[var(--accent-primary)]/15 rounded-full blur-[100px]"
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.3, 0.15] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-[var(--accent-secondary)]/15 rounded-full blur-[100px]"
          />
        </div>

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12 text-center">
          <FadeIn>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6">
              Let's <span className="gradient-text">Connect</span>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-2xl mx-auto">
              Have a project in mind? Let's discuss how we can work together to bring your vision to life.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <FadeIn>
              <div>
                <h2 className="font-display text-3xl font-bold mb-6">
                  Send a <span className="gradient-text">Message</span>
                </h2>
                <p className="text-[var(--text-secondary)] mb-8">
                  Fill out the form below and I'll get back to you within 24 hours.
                </p>

                <form className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                        placeholder="john@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                      Company (Optional)
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors"
                      placeholder="Your Company"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                      Project Type
                    </label>
                    <select className="w-full px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors">
                      <option value="">Select a project type</option>
                      <option value="ai">AI Solutions</option>
                      <option value="automation">Business Automation</option>
                      <option value="consulting">AI Consulting</option>
                      <option value="development">Software Development</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl bg-[var(--surface)] border border-[var(--border)] text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-semibold text-[var(--bg-primary)] bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] hover:scale-[1.02] transition-transform"
                  >
                    Send Message
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </FadeIn>

            {/* Contact Info */}
            <FadeIn delay={0.2}>
              <div className="space-y-8">
                <h2 className="font-display text-3xl font-bold mb-6">
                  Other Ways to <span className="gradient-text">Reach Me</span>
                </h2>

                <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)]">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-[var(--accent-primary)]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)] mb-1">Email</h3>
                      <a
                        href="mailto:hi@joshstrohm.me"
                        className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                      >
                        hi@joshstrohm.me
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)]">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[var(--accent-secondary)]/10 flex items-center justify-center flex-shrink-0">
                      <Linkedin className="w-6 h-6 text-[var(--accent-secondary)]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)] mb-1">LinkedIn</h3>
                      <a
                        href="https://www.linkedin.com/in/joshua-w-strohm/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                      >
                        linkedin.com/in/joshua-w-strohm
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)]">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center flex-shrink-0">
                      <Twitter className="w-6 h-6 text-[var(--accent-primary)]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)] mb-1">Twitter</h3>
                      <a
                        href="https://twitter.com/joshwstrohm"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
                      >
                        @joshwstrohm
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)]">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[var(--accent-tertiary)]/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-[var(--accent-tertiary)]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)] mb-1">Location</h3>
                      <p className="text-[var(--text-secondary)]">Based in Pennsylvania, US</p>
                      <p className="text-[var(--text-muted)] text-sm">Available for remote work worldwide</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)]">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-[var(--accent-primary)]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[var(--text-primary)] mb-1">Availability</h3>
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-[var(--accent-tertiary)] animate-pulse" />
                        <span className="text-[var(--text-secondary)]">Available for new projects</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </>
  );
}
