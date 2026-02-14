"use client";

import Link from "next/link";
import { ArrowLeft, Check, ExternalLink, Github, Calendar } from "lucide-react";
import { motion } from "framer-motion";

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

interface Project {
  id: number;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  fullDescription: string;
  tags: string[];
  image: string;
  techStack: string[];
  features: string[];
  results: string[];
  link: string;
}

export default function ProjectClient({ 
  project, 
  relatedProjects 
}: { 
  project: Project; 
  relatedProjects: Project[];
}) {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-[var(--bg-primary)]">
          <div 
            className="absolute inset-0 opacity-30"
            style={{ background: project.image }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--bg-primary)] via-[var(--bg-primary)]/90 to-[var(--bg-primary)]" />
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--accent-primary)]/20 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.3, 0.15] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[var(--accent-secondary)]/20 rounded-full blur-[100px]"
          />
        </div>

        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(var(--text-primary) 1px, transparent 1px),
                           linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />

        <div className="relative z-10 max-w-[1200px] mx-auto px-6 lg:px-12 pt-24">
          <FadeIn>
            <Link 
              href="/work" 
              className="inline-flex items-center gap-2 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors mb-8 group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Back to Work
            </Link>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="px-4 py-1.5 text-sm font-medium rounded-full bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] text-[var(--bg-primary)]">
                {project.category}
              </span>
              <div className="flex items-center gap-2 text-[var(--text-muted)]">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">2024</span>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 leading-tight">
              {project.title}
            </h1>
          </FadeIn>
          
          <FadeIn delay={0.3}>
            <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              {project.shortDescription}
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="flex flex-wrap gap-2 mt-8">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 text-sm rounded-full bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-[var(--border)] flex justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-[var(--accent-primary)]" />
          </div>
        </motion.div>
      </section>

      {/* Project Hero Image */}
      <section className="relative -mt-8">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[300px] md:h-[500px] rounded-3xl overflow-hidden"
            style={{ background: project.image }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Project Content */}
      <section className="py-24 bg-[var(--bg-secondary)]">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-8">
              <FadeIn>
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
                  About This <span className="gradient-text">Project</span>
                </h2>
                <div className="prose prose-invert max-w-none">
                  <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <p className="text-[var(--text-secondary)] text-lg leading-relaxed">
                    {project.fullDescription}
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 mt-12">
                  Key <span className="gradient-text">Features</span>
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3 p-4 rounded-xl bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent-primary)] transition-colors">
                      <div className="w-6 h-6 rounded-full bg-[var(--accent-primary)]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[var(--accent-primary)]" />
                      </div>
                      <span className="text-[var(--text-secondary)]">{feature}</span>
                    </div>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <h2 className="font-display text-3xl md:text-4xl font-bold mb-6 mt-12">
                  Results & <span className="gradient-text">Impact</span>
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.results.map((result, index) => (
                    <motion.div 
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      className="p-6 rounded-2xl bg-gradient-to-br from-[var(--accent-primary)]/10 via-[var(--accent-secondary)]/10 to-[var(--accent-tertiary)]/10 border border-[var(--accent-primary)]/20"
                    >
                      <span className="font-display text-xl font-bold gradient-text">{result}</span>
                    </motion.div>
                  ))}
                </div>
              </FadeIn>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <FadeIn delay={0.1}>
                  <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)]">
                    <h3 className="font-display text-lg font-semibold mb-4 flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[var(--accent-primary)]" />
                      Tech Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1.5 text-sm rounded-lg bg-[var(--bg-tertiary)] text-[var(--text-secondary)] border border-[var(--border)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </FadeIn>

                <FadeIn delay={0.2}>
                  <div className="p-6 rounded-2xl bg-[var(--surface)] border border-[var(--border)]">
                    <h3 className="font-display text-lg font-semibold mb-4">Project Links</h3>
                    <div className="space-y-3">
                      <a
                        href="#"
                        className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-primary)] transition-all group"
                      >
                        <ExternalLink className="w-5 h-5" />
                        <span>Live Demo</span>
                        <ExternalLink className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                      <a
                        href="#"
                        className="flex items-center gap-3 p-3 rounded-xl bg-[var(--bg-tertiary)] text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:bg-[var(--bg-primary)] transition-all group"
                      >
                        <Github className="w-5 h-5" />
                        <span>View Code</span>
                        <ExternalLink className="w-4 h-4 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      {relatedProjects.length > 0 && (
        <section className="py-24 bg-[var(--bg-primary)]">
          <div className="max-w-[1200px] mx-auto px-6 lg:px-12">
            <FadeIn>
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 text-center">
                Related <span className="gradient-text">Projects</span>
              </h2>
            </FadeIn>
            <div className="grid md:grid-cols-3 gap-8">
              {relatedProjects.map((relatedProject, index) => (
                <FadeIn key={relatedProject.id} delay={index * 0.1}>
                  <Link href={`/work/${relatedProject.slug}/`}>
                    <div className="group cursor-pointer h-full">
                      <div
                        className="relative h-56 rounded-2xl overflow-hidden mb-5"
                        style={{ background: relatedProject.image }}
                      >
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <ArrowLeft className="w-8 h-8 text-white rotate-180" />
                        </div>
                        <div className="absolute top-4 left-4">
                          <span className="px-3 py-1 text-xs font-medium rounded-full bg-black/50 backdrop-blur-sm text-white">
                            {relatedProject.category}
                          </span>
                        </div>
                      </div>
                      <h3 className="font-display text-xl font-semibold mb-2 text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {relatedProject.title}
                      </h3>
                      <p className="text-[var(--text-secondary)] line-clamp-2">
                        {relatedProject.shortDescription}
                      </p>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-primary)]/10 via-[var(--accent-secondary)]/10 to-[var(--accent-tertiary)]/10" />
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(26, 212, 212, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 80% 50%, rgba(237, 132, 29, 0.1) 0%, transparent 50%)`,
        }} />
        
        <div className="relative z-10 max-w-[800px] mx-auto px-6 lg:px-12 text-center">
          <FadeIn>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
              Have a <span className="gradient-text">Similar Project</span> in Mind?
            </h2>
            <p className="text-[var(--text-secondary)] text-lg mb-10 max-w-xl mx-auto">
              Let&apos;s discuss how I can help bring your vision to life with cutting-edge AI and automation solutions.
            </p>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-[var(--bg-primary)] bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-secondary)] hover:scale-105 transition-transform"
            >
              Get In Touch
              <ArrowLeft className="w-5 h-5 rotate-180" />
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
