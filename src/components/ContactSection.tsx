import { type FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  UserPlus,
} from "lucide-react";
import { portfolioData } from "../data.js";
import {
  handleMagneticMove,
  handleSheenPointerMove,
  resetMagneticMove,
} from "../lib/motion";
import { buildReferralIntro, copyTextToClipboard } from "../lib/referralIntro";
import { downloadAnthonyVCard } from "../lib/vcard";
import { Reveal } from "./Reveal";

type InquiryPresetId = "internship" | "collab" | "hackathon" | "general";

const INQUIRY_PRESETS: {
  id: InquiryPresetId;
  label: string;
  subject: string;
  message: string;
}[] = [
  {
    id: "internship",
    label: "Internship",
    subject: "Software Engineering / AI-ML Internship Opportunity",
    message:
      "Hi Anthony, we came across your portfolio and would like to discuss an internship opportunity in software engineering or AI/ML.",
  },
  {
    id: "collab",
    label: "Project Collab",
    subject: "Project Collaboration Inquiry",
    message:
      "Hi Anthony, I'd love to collaborate on a full-stack or AI/ML build and explore working together.",
  },
  {
    id: "hackathon",
    label: "Hackathon",
    subject: "Hackathon Team Invitation",
    message:
      "Hi Anthony, we're putting together a team for an upcoming hackathon and would love to have you join us.",
  },
  {
    id: "general",
    label: "Say Hello",
    subject: "Connecting via Portfolio",
    message:
      "Hi Anthony, reaching out after exploring your portfolio—would be glad to connect!",
  },
];

export function ContactSection() {
  const { contact } = portfolioData;
  const [selectedPreset, setSelectedPreset] = useState<InquiryPresetId | null>(
    null
  );
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
  const [copiedReferral, setCopiedReferral] = useState(false);
  const [savedVCard, setSavedVCard] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const referralTimerRef = useRef<number | null>(null);
  const vcardTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      if (referralTimerRef.current) window.clearTimeout(referralTimerRef.current);
      if (vcardTimerRef.current) window.clearTimeout(vcardTimerRef.current);
    };
  }, []);

  const handleCopyReferral = async () => {
    const ok = await copyTextToClipboard(buildReferralIntro());
    if (ok) {
      setCopiedReferral(true);
      if (referralTimerRef.current) window.clearTimeout(referralTimerRef.current);
      referralTimerRef.current = window.setTimeout(
        () => setCopiedReferral(false),
        2200
      );
    }
  };

  const handleDownloadVCard = () => {
    downloadAnthonyVCard();
    setSavedVCard(true);
    if (vcardTimerRef.current) window.clearTimeout(vcardTimerRef.current);
    vcardTimerRef.current = window.setTimeout(() => setSavedVCard(false), 2200);
  };

  const applyInquiryPreset = (preset: (typeof INQUIRY_PRESETS)[number]) => {
    setSelectedPreset(preset.id);
    setSubject(preset.subject);
    setMessage(preset.message);
    if (mailtoHref) setMailtoHref(null);
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = senderEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setMailtoHref(null);
      setErrorMessage("Please fill in your name, email, and message.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setMailtoHref(null);
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setErrorMessage(null);
    const resolvedSubject = subject.trim()
      ? subject.trim()
      : `Portfolio inquiry from ${trimmedName}`;
    const bodyText = `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`;
    const href = `mailto:${contact.email}?subject=${encodeURIComponent(
      resolvedSubject
    )}&body=${encodeURIComponent(bodyText)}`;

    setMailtoHref(href);
    const link = document.createElement("a");
    link.href = href;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async (label: string, text: string) => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopiedLabel(label);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedLabel((prev) => (prev === label ? null : prev));
      }, 2000);
    }
  };

  const formatUrlLabel = (url: string) =>
    url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "");

  const contactLinks = [
    {
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
      icon: Mail,
      external: false,
      copyable: true,
    },
    {
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s+/g, "")}`,
      icon: Phone,
      external: false,
      copyable: true,
    },
    {
      label: "LinkedIn",
      value: formatUrlLabel(contact.linkedin),
      href: contact.linkedin,
      icon: Linkedin,
      external: true,
      copyable: false,
    },
    {
      label: "GitHub",
      value: formatUrlLabel(contact.github),
      href: contact.github,
      icon: Github,
      external: true,
      copyable: false,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left column: Editorial "LET'S WORK TOGETHER" statement */}
            <div className="lg:col-span-4 flex flex-col justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-red-600 dark:text-red-500">
                  07. {contact.lead}
                </p>
                <h2
                  id="contact-heading"
                  className="mt-2 font-display text-4xl sm:text-5xl font-bold uppercase leading-[0.95] tracking-tight text-zinc-950 dark:text-zinc-50 text-balance"
                >
                  {contact.heading}
                </h2>
                <p className="mt-5 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {contact.description}
                </p>
              </div>

              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${contact.email}`}
                  className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-wider text-red-600 dark:text-red-500 transition-colors hover:text-red-500 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-red-600/60 dark:border-red-500/60 transition-transform duration-150 group-hover:translate-x-0.5">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>Open to Internships &amp; Projects</span>
                </a>

                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleDownloadVCard}
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-red-600/50 dark:border-red-500/50 bg-red-600/10 px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-red-700 dark:text-red-400 whitespace-nowrap shrink-0 transition-colors hover:bg-red-600 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                    >
                      {savedVCard ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Saved .vcf</span>
                        </>
                      ) : (
                        <>
                          <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Save Contact (.vcf)</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyReferral}
                      className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-[#111114] px-3.5 py-2 font-mono text-[11px] uppercase tracking-wider text-zinc-800 dark:text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-red-500/60 hover:text-red-600 dark:hover:text-red-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                    >
                      {copiedReferral ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-red-600 dark:text-red-400"
                            aria-hidden="true"
                          />
                          <span>Copied Referral Intro</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Intro for Referrals</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    {savedVCard
                      ? "Anthony_Joshua_L.vcf downloaded for your address book."
                      : copiedReferral
                        ? "3-line summary + links copied to clipboard."
                        : "Save .vcf contact card or copy a crisp 3-line referral intro."}
                  </p>
                </div>
              </div>
            </div>

            {/* Middle column: Circular crimson-ringed icon links */}
            <div className="lg:col-span-4">
              <ul
                className="divide-y divide-zinc-200 dark:divide-zinc-800/80 border-y border-zinc-200 dark:border-zinc-800/80"
                aria-label="Direct contact links"
              >
                {contactLinks.map((item) => {
                  const Icon = item.icon;
                  const isCopied = copiedLabel === item.label;
                  return (
                    <li
                      key={item.label}
                      className="flex min-h-[64px] items-center justify-between gap-3 py-3.5"
                    >
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="group flex min-w-0 flex-1 items-center gap-4 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-sm"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-red-600/50 dark:border-red-500/50 bg-white dark:bg-[#111114] text-red-600 dark:text-red-400 transition-colors group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                            {item.label}
                          </span>
                          <span className="block truncate text-sm font-medium text-zinc-900 dark:text-zinc-100 transition-colors group-hover:text-red-600 dark:group-hover:text-red-400">
                            {item.value}
                          </span>
                        </span>
                      </a>

                      {item.copyable && (
                        <button
                          type="button"
                          onClick={() => handleCopy(item.label, item.value)}
                          aria-label={`Copy ${item.label}`}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-300 whitespace-nowrap shrink-0 transition-colors hover:border-red-500/50 hover:text-red-600 dark:hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check
                                className="h-3.5 w-3.5 text-red-600 dark:text-red-400"
                                aria-hidden="true"
                              />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right column: Mailto contact form */}
            <div className="lg:col-span-4">
              <form
                onSubmit={handleSubmit}
                onPointerMove={handleSheenPointerMove}
                noValidate
                className="sheen-card rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white dark:bg-[#111114] p-6"
              >
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-zinc-950 dark:text-zinc-100">
                  Send a message
                </h3>
                <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                  Opens your email client addressed to{" "}
                  <span className="font-mono text-zinc-900 dark:text-zinc-200">
                    {contact.email}
                  </span>
                  .
                </p>

                {/* Smart Opportunity Inquiry Presets */}
                <div className="mt-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Quick Inquiry Template
                  </p>
                  <div
                    role="group"
                    aria-label="Quick inquiry type presets"
                    className="mt-1.5 flex flex-wrap gap-1.5"
                  >
                    {INQUIRY_PRESETS.map((preset) => {
                      const active = selectedPreset === preset.id;
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => applyInquiryPreset(preset)}
                          className={`min-h-[30px] rounded border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 ${
                            active
                              ? "border-red-600 bg-red-600 text-white"
                              : "border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#08080a] text-zinc-600 dark:text-zinc-400 hover:border-red-500/50 hover:text-zinc-950 dark:hover:text-zinc-100"
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 space-y-3.5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (mailtoHref) setMailtoHref(null);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder="Your name"
                      className="mt-1 block w-full rounded-md border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-[#08080a] px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => {
                        setSenderEmail(e.target.value);
                        if (mailtoHref) setMailtoHref(null);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder="you@example.com"
                      className="mt-1 block w-full rounded-md border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-[#08080a] px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={subject}
                      onChange={(e) => {
                        setSubject(e.target.value);
                        if (mailtoHref) setMailtoHref(null);
                      }}
                      placeholder="Internship / Collaboration"
                      className="mt-1 block w-full rounded-md border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-[#08080a] px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (mailtoHref) setMailtoHref(null);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder="Write your message..."
                      className="mt-1 block w-full resize-y rounded-md border border-zinc-300 dark:border-zinc-800 bg-zinc-50 dark:bg-[#08080a] px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/30"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <p
                    role="alert"
                    className="mt-3 text-xs font-medium text-red-600 dark:text-red-400"
                  >
                    {errorMessage}
                  </p>
                )}

                {mailtoHref && !errorMessage && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="mt-3 text-xs text-zinc-600 dark:text-zinc-400"
                  >
                    Email client opening.{" "}
                    <a
                      href={mailtoHref}
                      className="font-medium text-red-600 dark:text-red-400 underline underline-offset-2"
                    >
                      Open draft manually
                    </a>
                    .
                  </p>
                )}

                <div className="mt-5">
                  <button
                    type="submit"
                    onPointerMove={(e) => handleMagneticMove(e, 3)}
                    onPointerLeave={resetMagneticMove}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-red-600 px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 cursor-pointer"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
