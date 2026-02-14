import Link from "next/link";
import Image from "next/image";
import { Linkedin, Twitter, Github, Mail, ArrowUpRight } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

const services = [
  { href: "/services", label: "AI Solutions" },
  { href: "/services", label: "Automation" },
  { href: "/services", label: "Consulting" },
  { href: "/services", label: "Development" },
];

const socials = [
  { href: "https://www.linkedin.com/in/joshua-w-strohm/", icon: Linkedin, label: "LinkedIn" },
  { href: "https://twitter.com/joshwstrohm", icon: Twitter, label: "Twitter" },
  { href: "https://github.com/joshstrohm", icon: Github, label: "GitHub" },
  { href: "mailto:hi@joshstrohm.com", icon: Mail, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[var(--bg-secondary)] border-t border-[var(--border)]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent-primary)] to-transparent opacity-50" />
      
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 relative rounded-lg overflow-hidden">
                <Image
                  src="/JoshStrohm.com.jpeg"
                  alt="Josh Strohm"
                  fill
                  className="object-cover"
                />
              </div>
              <span className="font-display font-semibold text-xl text-[var(--text-primary)]">
                Josh Strohm
              </span>
            </Link>
            <p className="text-[var(--text-secondary)] mb-6 leading-relaxed">
              Entrepreneur, AI Specialist, and Automation Expert helping businesses transform with cutting-edge technology.
            </p>
            <div className="flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-all"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg text-[var(--text-primary)] mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors flex items-center gap-2 group"
                  >
                    {link.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg text-[var(--text-primary)] mb-6">
              Services
            </h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors flex items-center gap-2 group"
                  >
                    {service.label}
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg text-[var(--text-primary)] mb-6">
              Get In Touch
            </h4>
            <div className="space-y-4">
              <a
                href="mailto:hi@joshstrohm.com"
                className="block text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                hi@joshstrohm.com
              </a>
              <p className="text-[var(--text-muted)] text-sm">
                Based in the US<br />
                Available for remote work worldwide
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[var(--border)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[var(--text-muted)] text-sm">
            © {new Date().getFullYear()} Josh Strohm. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-[var(--text-muted)] text-sm hover:text-[var(--text-secondary)] transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-[var(--text-muted)] text-sm hover:text-[var(--text-secondary)] transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
