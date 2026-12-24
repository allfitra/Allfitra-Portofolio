import { Link } from 'react-router-dom';

import { cvLink, photos } from '@/pages/main/contact/data/database';

import { email, socials } from '../data/database';

export const Contact = () => (
  <section id="contact" className="section">
    <div className="shell">
      <h2 className="section-title !mb-5">Let’s talk</h2>
      <p className="max-w-[34rem] text-lg leading-relaxed text-[var(--text-secondary)]">
        Have a project in mind, a role to fill, or just want to chat? Email is the fastest way to
        reach me.
      </p>
      <a
        href={`mailto:${email}`}
        className="mt-6 inline-block break-all font-heading text-2xl font-bold text-[var(--accent-primary)] underline decoration-2 underline-offset-8 sm:text-4xl"
      >
        {email}
      </a>

      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        {socials.map((social) => (
          <li key={social.label}>
            <a href={social.href} target="_blank" rel="noopener noreferrer" className="text-link">
              {social.label}
            </a>
          </li>
        ))}
        <li>
          <a href={cvLink} target="_blank" rel="noopener noreferrer" className="text-link">
            Download CV
          </a>
        </li>
        <li>
          <Link to="/send-message" className="text-link">
            Send an anonymous message
          </Link>
        </li>
      </ul>

      <div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-4">
        {photos.map((photo) => (
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            className="aspect-[3/4] w-full rounded-lg object-cover"
          />
        ))}
      </div>
    </div>
  </section>
);
