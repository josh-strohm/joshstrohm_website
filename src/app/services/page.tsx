"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Sparkles, Workflow, TrendingUp, Code, Users, GraduationCap, ArrowRight, Check } from "lucide-react";

const services = [
  {
    icon: Sparkles,
    title: "AI Solutions Development",
    description: "Custom AI models and machine learning solutions tailored to your business needs.",
    features: ["Custom AI Model Development", "LLM Integration & Fine-tuning", "Natural Language Processing", "Computer Vision Systems", "Predictive Analytics"],
    color: "var(--accent-primary)",
  },
  {
    icon: Workflow,
    title: "Business Process Automation",
    description: "Streamline operations and eliminate repetitive tasks with intelligent automation.",
    features: ["Workflow Automation", "RPA Implementation", "API Integration", "Custom Automation Scripts", "Process Optimization"],
    color: "var(--accent-secondary)",
  },
  {
    icon: TrendingUp,
    title: "AI Consulting",
    description: "Strategic guidance to help you leverage AI for business transformation.",
    features: ["AI Strategy & Roadmap", "Technology Assessment", "Implementation Planning", "Team Training & Enablement", "ROI Analysis"],
    color: "var(--accent-tertiary)",
  },
  {
    icon: Code,
    title: "Software Development",
    description: "End-to-end development of web applications, SaaS products, and APIs.",
    features: ["Web Application Development", "SaaS Product Development", "API Design & Integration", "Cloud Architecture", "Performance Optimization"],
    color: "var(--accent-primary)",
  },
  {
    icon: Users,
    title: "Technical Leadership",
    description: "Executive-level technical guidance for scaling your engineering organization.",
    features: ["CTO Advisory Services", "Architecture Design", "Team Building & Management", "Code Review & Best Practices", "Technical Debt Assessment"],
    color: "var(--accent-secondary)",
  },
  {
    icon: GraduationCap,
    title: "Workshops & Training",
    description: "Empower your team with hands-on AI and automation training.",
    features: ["AI Fundamentals", "Automation Best Practices", "Custom Training Programs", "Hands-on Labs", "Certification Paths"],
    color: "var(--accent-tertiary)",
  },
];

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function ServicesPage() {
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
              <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-2xl mx-auto">
              Expert AI and automation solutions to transform your business and drive growth.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <FadeIn key={service.title} delay={index * 0.1} className="h-full">
                <div className="group p-8 rounded-3xl bg-[var(--surface)] border border-[var(--border)] card-hover h-full hover:border-[var(--accent-primary)]/50 transition-all duration-300">
                  <div className="flex items-start gap-6">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
                      style={{ backgroundColor: `${service.color}20` }}
                    >
                      <service.icon className="w-8 h-8" style={{ color: service.color }} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-display text-2xl font-semibold mb-3 text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                        {service.description}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-[var(--accent-primary)]/10 flex items-center justify-center flex-shrink-0">
                              <Check className="w-3 h-3 text-[var(--accent-primary)]" />
                            </div>
                            <span className="text-[var(--text-secondary)] text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-primary)]/10 via-[var(--accent-secondary)]/10 to-[var(--accent-tertiary)]/10" />

        <div className="relative z-10 max-w-[800px] mx-auto px-6 lg:px-12 text-center">
          <FadeIn>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
              Ready to <span className="gradient-text">Get Started</span>?
            </h2>
            <p className="text-[var(--text-secondary)] text-lg mb-10 max-w-xl mx-auto">
              Let's discuss how I can help transform your business with AI and automation.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-[var(--bg-primary)] bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] hover:scale-105 transition-transform"
            >
              Schedule a Consultation
              <ArrowRight className="w-5 h-5" />
            </a>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
