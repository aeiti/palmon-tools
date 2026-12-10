import {
  formatPageTitle,
  useDocumentMeta,
} from '../hooks/useDocumentMeta.js';

const REPO_URL = 'https://github.com/aeiti/palmon-tools';
const ISSUES_URL = `${REPO_URL}/issues`;
const BMC_URL = 'https://buymeacoffee.com/aeiti';

export default function About() {
  useDocumentMeta({
    title: formatPageTitle('About'),
    description:
      'About Palmon Tools — a free fan-made set of calculators and trackers for Palmon: Survival. No login, no server: everything is stored locally in your browser.',
  });

  return (
    <article className="flex flex-col gap-6 text-slate-300">
      <header>
        <h1 className="h-page">About</h1>
      </header>

      <section className="flex flex-col gap-2">
        <h2 className="h-section">What this is</h2>
        <p>
          I build Palmon Tools, a free set of calculators and inventory
          trackers for <em>Palmon: Survival</em>, in my spare time, for fun
          and to help the community. No ads, no logins, just tools you can
          pull up mid-game on your phone.
        </p>
        <p>
          Everything you enter is saved locally in your browser. Nothing is
          sent to a server.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="h-section">Support</h2>
        <p>
          If these tools have saved you some time, a{' '}
          <a
            href={BMC_URL}
            target="_blank"
            rel="noreferrer"
            className="link-inline"
          >
            coffee or a bundle
          </a>{' '}
          helps fuel the next one.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="h-section">Disclaimer</h2>
        <p>
          This is a fan-made project. It is not affiliated with, endorsed by,
          or sponsored by the publisher or developers of <em>Palmon: Survival</em>.
          All game names and assets belong to their respective owners.
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="h-section">Feedback</h2>
        <p>
          Found a bug, have an idea for another tool, or spotted incorrect
          data? Open an issue on{' '}
          <a
            href={ISSUES_URL}
            target="_blank"
            rel="noreferrer"
            className="link-inline"
          >
            GitHub
          </a>
          .
        </p>
      </section>

      <section className="flex flex-col gap-2">
        <h2 className="h-section">Tech &amp; credits</h2>
        <p>
          Built with React, Vite, and Tailwind CSS. Source is on{' '}
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="link-inline"
          >
            GitHub
          </a>
          .
        </p>
      </section>
    </article>
  );
}
