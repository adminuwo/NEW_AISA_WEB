import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  FileSearch,
  Globe2,
  KeyRound,
  Laptop,
  Lock,
  MapPin,
  MessageSquareText,
  Mic,
  Smartphone,
  UserCog,
} from 'lucide-react';

const GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.uwo.aisa';
const APP_STORE = 'https://apps.apple.com/in/app/aisa/id6779135418';

const WHAT_AISA_DOES = [
  {
    icon: MessageSquareText,
    title: 'Talks like you do',
    body: 'Ask in English, Hindi, Hinglish or any of 19 languages. AISA™ answers in the language you wrote in, and asks you back when your question is too vague to answer well.',
  },
  {
    icon: Mic,
    title: 'Hear it, say it',
    body: 'Dictate a prompt with your voice, and play any reply aloud whenever you want. Nothing speaks on its own.',
  },
  {
    icon: FileSearch,
    title: 'Reads what you attach',
    body: 'Drop in a screenshot, photo, PDF or Word file and ask about it. Summaries, explanations, the text inside an image.',
  },
  {
    icon: Lock,
    title: 'Private chats stay private',
    body: 'Lock any conversation behind a 4-digit PIN, switch history off, and sign out of any device you no longer use.',
  },
];

const ECOSYSTEM = [
  {
    name: 'AI Mall',
    logo: '/images/aimall-logo.png',
    body: 'A marketplace of specialised AI agents, opened from inside AISA™.',
  },
  {
    name: 'AI Legal',
    logo: '/images/ai-legal-logo.png',
    body: 'Legal research, contract drafting and document review.',
  },
  {
    name: 'AIEducation',
    logo: '/images/ai-education-logo.png',
    body: 'Study help, homework support and exam preparation.',
  },
  {
    name: 'UWO Connect',
    logo: '/images/uwo-connect-logo.png',
    body: 'Professional networking and social-media automation for businesses.',
  },
];

const PRIVACY_POINTS = [
  { icon: KeyRound, text: 'Chat Lock with a 4-digit PIN, per conversation' },
  { icon: UserCog, text: 'See every signed-in device and revoke any of them' },
  { icon: Laptop, text: 'Turn chat history off whenever you like' },
  { icon: Building2, text: 'Delete your account and chats permanently, in one step' },
];

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="font-mono text-xs font-bold tracking-widest"
        style={{ color: 'var(--primary)' }}
      >
        {index}
      </span>
      <span className="h-px w-10" style={{ background: 'var(--primary)', opacity: 0.4 }} />
      <span
        className="text-xs font-bold uppercase tracking-[0.22em]"
        style={{ color: 'var(--text-muted)' }}
      >
        {children}
      </span>
    </div>
  );
}

export function AboutUs({ embedded = false }: { embedded?: boolean }) {
  const Heading = embedded ? 'h2' : 'h1';

  return (
    <div className={embedded ? 'space-y-14' : 'space-y-20 sm:space-y-28'}>
      {/* Hero */}
      <section className="relative">
        {!embedded && (
          <>
            <div
              className="pointer-events-none absolute -left-24 -top-16 h-72 w-72 rounded-full opacity-60 blur-3xl"
              style={{ background: 'rgba(139, 92, 246, 0.18)' }}
            />
            <div
              className="pointer-events-none absolute -right-20 top-24 h-64 w-64 rounded-full opacity-60 blur-3xl"
              style={{ background: 'rgba(91, 82, 236, 0.16)' }}
            />
          </>
        )}
        <div className="relative grid items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <SectionLabel index="About">AISA™ by UWO™</SectionLabel>
            <Heading
              className={`font-extrabold leading-[1.08] tracking-tight ${
                embedded ? 'text-3xl' : 'text-4xl sm:text-5xl lg:text-6xl'
              }`}
              style={{ color: 'var(--text-dark)' }}
            >
              An AI assistant that{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(90deg, #5B52EC 0%, #8B5CF6 100%)' }}
              >
                answers in your language.
              </span>
            </Heading>
            <p
              className="max-w-xl text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--text-muted)' }}
            >
              AISA™ is an AI assistant made by{' '}
              <strong style={{ color: 'var(--text-dark)' }}>
                Unified Web Options &amp; Services Private Limited
              </strong>{' '}
              (UWO™), a technology company based in Jabalpur, Madhya Pradesh. One account gives you
              the same chats on the web, on Android and on iOS.
            </p>
          </div>

          {/* Identity card */}
          <div className="lg:col-span-5">
            <div
              className="relative overflow-hidden rounded-[32px] border p-6 shadow-xl sm:p-7"
              style={{ background: 'var(--modal-gradient)', borderColor: 'var(--card-border)' }}
            >
              <div className="flex items-center gap-3.5">
                <img
                  src="/images/aisa-mark.png"
                  alt="AISA™"
                  className="h-14 w-14 rounded-2xl object-contain"
                />
                <div>
                  <div className="text-xl font-extrabold" style={{ color: 'var(--text-dark)' }}>
                    AISA™
                  </div>
                  <div className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
                    Artificial Intelligence Super App
                  </div>
                </div>
              </div>

              <dl
                className="mt-6 divide-y text-sm"
                style={{ borderColor: 'var(--border-light)' }}
              >
                {[
                  ['Made by', 'Unified Web Options & Services Pvt. Ltd.'],
                  ['Based in', 'Jabalpur, Madhya Pradesh, India'],
                  ['Languages', '19, including 10 Indian languages'],
                  ['Available on', 'Web · Android · iOS'],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-start justify-between gap-4 py-3"
                    style={{ borderColor: 'var(--border-light)' }}
                  >
                    <dt className="shrink-0 font-semibold" style={{ color: 'var(--text-subtle)' }}>
                      {k}
                    </dt>
                    <dd
                      className="text-right font-bold"
                      style={{ color: 'var(--text-dark)' }}
                    >
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="grid gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionLabel index="01">Who we are</SectionLabel>
          <h2
            className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl"
            style={{ color: 'var(--text-dark)' }}
          >
            The company behind the assistant
          </h2>
        </div>
        <div
          className="space-y-4 text-base leading-[1.8] lg:col-span-8"
          style={{ color: 'var(--text-muted)' }}
        >
          <p>
            <strong style={{ color: 'var(--text-dark)' }}>
              Unified Web Options &amp; Services Private Limited
            </strong>
            , known as UWO™, builds software products from its base in Jabalpur. AISA™ is the one
            most people meet first: a plain chat window where you can ask a question, attach a
            file, or just talk.
          </p>
          <p>
            Around it sits a small family of UWO products, such as AI Mall, AI Legal, AIEducation
            and UWO Connect. AISA™ is the front door to all of them, so you don&apos;t have to
            hunt for the right tool before you get started.
          </p>
          <p className="inline-flex items-center gap-2 text-sm font-semibold">
            <MapPin className="h-4 w-4" style={{ color: 'var(--primary)' }} />
            Jabalpur, Madhya Pradesh
          </p>
        </div>
      </section>

      {/* What AISA does */}
      <section className="space-y-8">
        <div className="max-w-2xl">
          <SectionLabel index="02">What AISA™ does</SectionLabel>
          <h2
            className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl"
            style={{ color: 'var(--text-dark)' }}
          >
            Everyday help, without the learning curve
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {WHAT_AISA_DOES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="group flex gap-4 rounded-[28px] border p-6 transition hover:-translate-y-0.5 hover:shadow-lg"
                style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
              >
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                  style={{ background: 'var(--pill-bg)', color: 'var(--primary)' }}
                >
                  <Icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold" style={{ color: 'var(--text-dark)' }}>
                    {item.title}
                  </h3>
                  <p
                    className="mt-1.5 text-sm leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Ecosystem */}
      <section className="space-y-8">
        <div className="max-w-2xl">
          <SectionLabel index="03">The UWO ecosystem</SectionLabel>
          <h2
            className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl"
            style={{ color: 'var(--text-dark)' }}
          >
            One assistant, a few specialists
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            When your question needs a specialist, AISA™ points you to the UWO product built for
            it.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ECOSYSTEM.map((p) => (
            <div
              key={p.name}
              className="rounded-3xl border p-5"
              style={{ background: 'var(--surface-bg)', borderColor: 'var(--border-light)' }}
            >
              <img
                src={p.logo}
                alt={p.name}
                className="h-11 w-11 rounded-xl object-contain"
              />
              <h3 className="mt-4 text-base font-extrabold" style={{ color: 'var(--text-dark)' }}>
                {p.name}
              </h3>
              <p className="mt-1 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Everywhere + privacy */}
      <section className="grid gap-6 lg:grid-cols-2">
        <div
          className="rounded-[32px] p-7 text-white sm:p-9"
          style={{ background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)' }}
        >
          <SectionLabel index="04">
            <span className="text-indigo-100">Everywhere</span>
          </SectionLabel>
          <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl">
            Start on your phone, continue on your laptop
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-indigo-100 sm:text-base">
            AISA™ uses a single account and a single backend, so your chats, settings and agents
            are the same on aisa24.com, Android and iOS.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={GOOGLE_PLAY}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/25"
            >
              <Smartphone className="h-4 w-4" />
              Google Play
            </a>
            <a
              href={APP_STORE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl bg-white/15 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/25"
            >
              <Smartphone className="h-4 w-4" />
              App Store
            </a>
          </div>
        </div>

        <div
          className="rounded-[32px] border p-7 sm:p-9"
          style={{ background: 'var(--card-bg)', borderColor: 'var(--card-border)' }}
        >
          <SectionLabel index="05">Your data</SectionLabel>
          <h2
            className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl"
            style={{ color: 'var(--text-dark)' }}
          >
            You stay in control
          </h2>
          <ul className="mt-5 space-y-3.5">
            {PRIVACY_POINTS.map((p) => {
              const Icon = p.icon;
              return (
                <li key={p.text} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: 'var(--pill-bg)', color: 'var(--primary)' }}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <span
                    className="pt-1 text-sm leading-relaxed sm:text-[15px]"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {p.text}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section
        className="flex flex-col items-start justify-between gap-6 rounded-[32px] border p-7 sm:flex-row sm:items-center sm:p-9"
        style={{ background: 'var(--surface-bg)', borderColor: 'var(--border-light)' }}
      >
        <div className="max-w-xl">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em]" style={{ color: 'var(--primary)' }}>
            <Globe2 className="h-4 w-4" />
            Say hello
          </div>
          <h2
            className="mt-2 text-2xl font-extrabold sm:text-3xl"
            style={{ color: 'var(--text-dark)' }}
          >
            Try AISA™, or talk to the team
          </h2>
          <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Questions about AISA™ or UWO™? Write to{' '}
            <a href="mailto:admin@uwo24.com" className="font-bold underline">
              admin@uwo24.com
            </a>{' '}
            or call{' '}
            <a href="tel:+918358990909" className="font-bold underline">
              +91 83589 90909
            </a>
            .
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/chat"
            className="inline-flex items-center gap-2 rounded-2xl px-6 py-3 text-sm font-bold text-white shadow-md transition hover:opacity-95"
            style={{ background: 'linear-gradient(90deg, #7C3AED 0%, #5B46F6 100%)' }}
          >
            Start chatting
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="rounded-2xl border px-6 py-3 text-sm font-bold transition hover:opacity-90"
            style={{
              background: 'var(--card-bg)',
              borderColor: 'var(--card-border)',
              color: 'var(--text-dark)',
            }}
          >
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}
