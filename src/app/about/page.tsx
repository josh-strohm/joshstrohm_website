"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { Sparkles, Workflow, Cloud, Code, Target, Lightbulb, Rocket, Heart } from "lucide-react";

const skills = [
  { category: "AI & Machine Learning", items: ["Natural Language Processing", "Computer Vision", "LLM Integration", "Predictive Analytics"], icon: Sparkles },
  { category: "Automation", items: ["Workflow Automation", "RPA Implementation", "API Integration", "Process Optimization"], icon: Workflow },
  { category: "Cloud & DevOps", items: ["AWS", "Azure", "Kubernetes", "CI/CD Pipelines"], icon: Cloud },
  { category: "Development", items: ["React/Next.js", "Python", "Node.js", "GraphQL"], icon: Code },
];

const timeline = [
  { year: "2024", title: "Founded AI Automation Company", description: "Launched venture focused on AI solutions for enterprise" },
  { year: "2022", title: "Led Digital Transformation", description: "Guided multiple Fortune 500 companies through AI adoption" },
  { year: "2020", title: "Built SaaS Products", description: "Created and scaled multiple B2B SaaS platforms" },
  { year: "2018", title: "Started Entrepreneurship Journey", description: "Founded first tech company" },
  { year: "2014", title: "Entered Tech Industry", description: "Began career in software development and AI" },
];

const values = [
  { icon: Target, title: "Results-Driven", description: "Every solution I build delivers measurable business value." },
  { icon: Lightbulb, title: "Innovation", description: "Pushing boundaries with cutting-edge AI and automation tech." },
  { icon: Rocket, title: "Scale-First", description: "Building solutions designed to grow from day one." },
  { icon: Heart, title: "Partnership", description: "Your success is my success. I'm in it for the long haul." },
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

export default function AboutPage() {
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
              About <span className="gradient-text">Me</span>
            </h1>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-2xl mx-auto">
              Passionate about leveraging technology to solve complex problems and drive business growth.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Bio Section */}
      <section className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="relative">
                <div className="w-full h-[500px] rounded-3xl overflow-hidden border border-[var(--border)] relative">
                  <Image
                    src="/Josh_Strohm.JPG"
                    alt="Josh Strohm"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 rounded-2xl bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center">
                  <Sparkles className="w-12 h-12 text-[var(--accent-primary)]" />
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                  Building the <span className="gradient-text">Future</span> with AI
                </h2>
                <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed">
                  <p>
                    I'm an entrepreneur, AI specialist, and automation expert with over 10 years of experience helping businesses transform through cutting-edge technology.
                  </p>
                  <p>
                    My journey began in software development, where I discovered my passion for building intelligent systems that solve real business problems. Over the years, I've founded multiple companies, led digital transformations at Fortune 500 companies, and helped startups scale from idea to market leader.
                  </p>
                  <p>
                    Today, I focus on bridging the gap between complex AI capabilities and practical business applications. I believe that the best technology is invisible—it just works seamlessly to deliver results.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  {["10+ Years Experience", "50+ Projects Delivered", "30+ Happy Clients", "3 Companies Founded"].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[var(--accent-primary)]" />
                      <span className="text-[var(--text-secondary)]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-24 bg-[var(--bg-primary)]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
                Skills & <span className="gradient-text">Expertise</span>
              </h2>
              <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
                Deep expertise across multiple technology domains, enabling me to deliver comprehensive solutions.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <FadeIn key={skill.category} delay={index * 0.1} className="h-full">
                <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] h-full transition-all duration-300 hover:border-[var(--accent-primary)]/50 hover:shadow-[0_0_30px_rgba(26,212,212,0.1)] group">
                  <div className="w-12 h-12 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <skill.icon className="w-6 h-6 text-[var(--accent-primary)]" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-4 text-[var(--text-primary)]">
                    {skill.category}
                  </h3>
                  <ul className="space-y-2">
                    {skill.items.map((item) => (
                      <li key={item} className="text-[var(--text-secondary)] text-sm flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-[var(--accent-secondary)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-[1000px] mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
                My <span className="gradient-text">Journey</span>
              </h2>
              <p className="text-[var(--text-secondary)] text-lg">
                Key milestones that shaped my career.
              </p>
            </div>
          </FadeIn>

          <div className="relative">
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--accent-primary)] via-[var(--accent-secondary)] to-[var(--accent-tertiary)] hidden lg:block" />

            {timeline.map((item, index) => (
              <FadeIn key={item.year} delay={index * 0.1}>
                <div className={`flex items-center gap-8 mb-12 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)] transition-all duration-300 hover:border-[var(--accent-primary)]/50">
                      <div className="text-[var(--accent-primary)] font-display font-bold text-lg mb-2">{item.year}</div>
                      <h3 className="font-display text-xl font-semibold mb-2 text-[var(--text-primary)]">{item.title}</h3>
                      <p className="text-[var(--text-secondary)]">{item.description}</p>
                    </div>
                  </div>
                  <div className="hidden lg:flex w-4 h-4 rounded-full bg-[var(--accent-primary)] border-4 border-[var(--bg-secondary)] z-10" />
                  <div className="flex-1" />
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-[var(--bg-primary)]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
                What I <span className="gradient-text">Stand For</span>
              </h2>
              <p className="text-[var(--text-secondary)] text-lg max-w-2xl mx-auto">
                Core values that drive every project I work on.
              </p>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <FadeIn key={value.title} delay={index * 0.1} className="h-full">
                <div className="p-8 rounded-2xl bg-[var(--surface)] border border-[var(--border)] text-center h-full transition-all duration-300 hover:border-[var(--accent-primary)] hover:shadow-[0_0_30px_rgba(26,212,212,0.15)] group">
                  <div className="w-14 h-14 rounded-xl bg-[var(--accent-primary)]/10 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-7 h-7 text-[var(--accent-primary)]" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3 text-[var(--text-primary)]">
                    {value.title}
                  </h3>
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
