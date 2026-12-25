import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const headingFont = { fontFamily: 'var(--font-display)' };
const linkClass = 'underline text-[#B33A2E]';

const sections = [
  {
    title: 'What you send us',
    body: (
      <>
        <p>
          <strong>Contact form:</strong> your name, phone number, project description and, if you add it, your email address.
        </p>
        <p>
          <strong>Project planner:</strong> your project type, plot size, builder status and timeline.
        </p>
        <p>We use these details to reply to your enquiry and discuss your project.</p>
      </>
    ),
  },
  {
    title: 'How it reaches us',
    body: (
      <p>
        When you choose WhatsApp, your message opens in WhatsApp for you to send. When you use the contact form's
        email option, it is delivered through EmailJS, an email service. The project planner's email option opens
        your own email app. Those services handle your information under their own privacy policies.
      </p>
    ),
  },
  {
    title: 'What is stored in your browser',
    body: (
      <p>
        We remember that you closed the privacy notice and that you have seen the opening animation. We do not use
        advertising or analytics trackers.
      </p>
    ),
  },
  {
    title: 'Other services on this website',
    body: (
      <p>
        The map is provided by Google Maps, fonts by Google Fonts and some photographs by Unsplash. Your browser
        connects to these services to load them, and they may receive technical details such as your IP address.
        Google Maps may also set cookies.
      </p>
    ),
  },
  {
    title: 'Your choices',
    body: (
      <p>
        To ask what details we hold about you, or to have them corrected or deleted, email{' '}
        <a className={linkClass} href="mailto:designs@mskassociates.com">designs@mskassociates.com</a> or call{' '}
        <a className={linkClass} href="tel:+919989090978">+91 99890 90978</a>.
      </p>
    ),
  },
];

const PrivacyPolicy = () => {
  useEffect(() => {
    document.title = 'Privacy Policy — MSKAssociates';
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="min-h-screen px-6 py-12" style={{ backgroundColor: 'var(--color-background)', fontFamily: 'var(--font-body)' }}>
      <div className="max-w-2xl mx-auto">
        <Link to="/" className={linkClass}>← Back to home</Link>
        <h1 className="text-4xl font-bold mt-8 mb-2" style={headingFont}>Privacy Policy</h1>
        <p className="text-sm opacity-60 mb-10">MSK Associates, Hanamakonda, Telangana · Last updated December 2026</p>
        {sections.map(({ title, body }) => (
          <section key={title} className="mb-8">
            <h2 className="text-xl font-semibold mb-3" style={headingFont}>{title}</h2>
            <div className="space-y-3 leading-relaxed">{body}</div>
          </section>
        ))}
      </div>
    </main>
  );
};

export default PrivacyPolicy;
