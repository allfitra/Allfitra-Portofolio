import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

import { Reveal } from '@/components/Reveal';
import { cvLink } from '@/pages/main/contact/data/database';

import { email, socials } from '../data/database';

const links = [...socials, { label: 'CV', href: cvLink }];

export const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="section flex flex-col justify-center !pb-16">
      <div className="shell !max-w-7xl">
        <Reveal>
          <h2 className="font-heading text-5xl font-black leading-[0.9] tracking-[-0.04em] sm:text-6xl md:text-7xl lg:text-8xl">
            Let’s build
            <br />
            <span className="text-[var(--accent-primary)]">something</span>
          </h2>
        </Reveal>

        <div className="mt-12 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${email}`}
            className="pill-btn bg-[var(--accent-primary)] text-[var(--accent-on)] md:!px-7 md:!py-4 md:text-lg"
          >
            {email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="pill-btn border border-[var(--glass-border)] md:!px-6 md:!py-4 md:text-lg"
          >
            {copied ? <Check size={20} aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <ul className="mt-16 grid border-t border-[var(--glass-border)] sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 text-lg font-semibold transition-colors hover:text-[var(--accent-primary)] sm:pr-8"
              >
                {link.label}
                <ArrowUpRight
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:rotate-45"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
