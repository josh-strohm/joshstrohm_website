"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useAnimation } from "framer-motion";
import { ArrowRight, Sparkles, Bot, Workflow, TrendingUp, ChevronDown, ExternalLink, Star, Play } from "lucide-react";

const stats = [
  { value: "10+", label: "Years Experience" },
  { value: "50+", label: "Projects Delivered" },
  { value: "30+", label: "Happy Clients" },
  { value: "3", label: "Companies Founded" },
];

const services = [
  {
    icon: Sparkles,
    title: "AI Solutions",
    description: "Custom AI models, machine learning integration, and intelligent automation to transform your business processes.",
    href: "/services",
    color: "var(--accent-primary)",
  },
  {
    icon: Workflow,
    title: "Automation",
    description: "Streamline workflows, eliminate repetitive tasks, and boost productivity with intelligent automation.",
    href: "/services",
    color: "var(--accent-secondary)",
  },
  {
    icon: TrendingUp,
    title: "Consulting",
    description: "Strategic guidance on AI adoption, technology roadmap, and digital transformation initiatives.",
    href: "/services",
    color: "var(--accent-tertiary)",
  },
];

const projects = [
  {
    title: "AI Customer Support Platform",
    description: "Intelligent chatbot system that reduced support tickets by 70% while improving customer satisfaction.",
    tags: ["AI", "NLP", "React"],
    image: "linear-gradient(135deg, #1AD4D4 0%, #ED841D 100%)",
  },
  {
    title: "Marketing Automation Suite",
    description: "Comprehensive automation platform that increased marketing efficiency by 3x for enterprise clients.",
    tags: ["Automation", "Node.js", "AWS"],
    image: "linear-gradient(135deg, #ED841D 0%, #34D399 100%)",
  },
  {
    title: "SaaS Revenue Platform",
    description: "Data-driven revenue operations platform helping startups scale their sales and billing processes.",
    tags: ["SaaS", "React", "Python"],
    image: "linear-gradient(135deg, #34D399 0%, #1AD4D4 100%)",
  },
];

const testimonials = [
  {
    quote: "Josh transformed our business with AI automation. We've seen a 300% increase in operational efficiency.",
    name: "Sarah Chen",
    role: "CEO, TechVentures Inc.",
    avatar: "#1AD4D4",
  },
  {
    quote: "Working with Josh was a game-changer. His AI solutions helped us scale beyond what we thought possible.",
    name: "Michael Rodriguez",
    role: "Founder, DataDriven Labs",
    avatar: "#ED841D",
  },
  {
    quote: "Exceptional technical expertise combined with business acumen. Josh delivers results that matter.",
    name: "Emily Watson",
    role: "CTO, InnovateCorp",
    avatar: "#34D399",
  },
];

function AnimatedCounter({ value, label }: { value: string; label: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (isInView) {
      const numValue = parseInt(value);
      let current = 0;
      const increment = numValue / 30;
      const timer = setInterval(() => {
        current += increment;
        if (current >= numValue) {
          setDisplayValue(value);
          clearInterval(timer);
        } else {
          setDisplayValue(Math.floor(current) + (value.includes("+") ? "+" : value.includes("3") ? "" : "+"));
        }
      }, 50);
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-5xl md:text-6xl font-bold gradient-text mb-2">
        {displayValue}
      </div>
      <div className="text-[var(--text-secondary)]">{label}</div>
    </div>
  );
}

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  return (
    <>
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-[var(--bg-primary)]">
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--accent-primary)]/5 via-transparent to-transparent" />
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--accent-primary)]/20 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[var(--accent-secondary)]/20 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.35, 0.2],
            }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute top-1/2 right-1/3 w-64 h-64 bg-[var(--accent-tertiary)]/15 rounded-full blur-[100px]"
          />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(var(--text-primary) 1px, transparent 1px),
                           linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12 text-center pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--surface)] border border-[var(--border)] mb-8"
          >
            <Sparkles className="w-4 h-4 text-[var(--accent-primary)]" />
            <span className="text-sm text-[var(--text-secondary)]">Available for new projects</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
          >
            Building the Future with{" "}
            <span className="gradient-text">Smart Automation</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-12"
          >
            Entrepreneur &nbsp;•&nbsp; AI Specialist &nbsp;•&nbsp; Automation Expert
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isHeroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/work"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-[var(--bg-primary)] bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] hover:scale-105 transition-transform"
            >
              View My Work
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] transition-colors"
            >
              Get In Touch
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isHeroInView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 1 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce-slow"
          >
            <ChevronDown className="w-8 h-8 text-[var(--text-muted)]" />
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-[var(--bg-secondary)] border-y border-[var(--border)]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            {stats.map((stat, index) => (
              <FadeIn key={stat.label} delay={index * 0.1}>
                <AnimatedCounter value={stat.value} label={stat.label} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-32 bg-[var(--bg-primary)]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
                What I <span className="gradient-text">Do</span>
              </h2>
              <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
                Leveraging cutting-edge AI and automation technologies to transform businesses and drive growth.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <FadeIn key={service.title} delay={index * 0.1} className="h-full">
                <Link href={service.href} className="block h-full">
                  <div className="group h-full p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] card-hover hover:border-[var(--accent-primary)]/50 transition-all duration-300">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: `${service.color}20` }}
                    >
                      <service.icon className="w-7 h-7" style={{ color: service.color }} />
                    </div>
                    <h3 className="font-display text-2xl font-semibold mb-4 text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-2 text-[var(--accent-primary)] font-medium">
                      Learn more <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-32 bg-[var(--bg-secondary)]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
              <div>
                <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
                  Featured <span className="gradient-text">Projects</span>
                </h2>
                <p className="text-[var(--text-secondary)] text-lg max-w-xl">
                  A selection of projects showcasing my expertise in AI, automation, and software development.
                </p>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-[var(--text-primary)] border border-[var(--border)] hover:border-[var(--accent-primary)] transition-colors"
              >
                View All Work
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <FadeIn key={project.title} delay={index * 0.1}>
                <div className="group cursor-pointer">
                  <div
                    className="relative h-64 rounded-2xl overflow-hidden mb-6"
                    style={{ background: project.image }}
                  >
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <ExternalLink className="w-10 h-10 text-white" />
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2 text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-sm rounded-full bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border border-[var(--border)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-[var(--bg-primary)]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
                Client <span className="gradient-text">Testimonials</span>
              </h2>
              <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
                What clients say about working with me.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <FadeIn key={testimonial.name} delay={index * 0.1}>
                <div className="p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)]">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-[var(--accent-primary)] text-[var(--accent-primary)]" />
                    ))}
                  </div>
                  <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center font-semibold text-[var(--bg-primary)]"
                      style={{ background: testimonial.avatar }}
                    >
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <div className="font-semibold text-[var(--text-primary)]">{testimonial.name}</div>
                      <div className="text-sm text-[var(--text-muted)]">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-primary)]/20 via-[var(--accent-secondary)]/20 to-[var(--accent-tertiary)]/20" />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(34, 211, 238, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 80% 50%, rgba(167, 139, 250, 0.1) 0%, transparent 50%)`,
        }} />

        <div className="relative z-10 max-w-[800px] mx-auto px-6 lg:px-12 text-center">
          <FadeIn>
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
              Ready to <span className="gradient-text">Transform</span> Your Business?
            </h2>
            <p className="text-[var(--text-secondary)] text-xl mb-10 max-w-xl mx-auto">
              Let's discuss how AI and automation can revolutionize your operations and drive growth.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 rounded-full font-semibold text-[var(--bg-primary)] bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] hover:scale-105 transition-transform text-lg"
            >
              Start a Conversation
              <Play className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
