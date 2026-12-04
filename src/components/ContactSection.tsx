import { type FormEvent, useState } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";
import { portfolioData } from "../data.js";
import { Reveal } from "./Reveal";

export function ContactSection() {
  const { contact } = portfolioData;
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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

  const formatUrlLabel = (url: string) =>
    url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "");

  const contactLinks = [
    {
      label: "Email",
      value: contact.email,
      href: `mailto:${contact.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: "Phone",
      value: contact.phone,
      href: `tel:${contact.phone.replace(/\s+/g, "")}`,
      icon: Phone,
      external: false,
    },
    {
      label: "LinkedIn",
      value: formatUrlLabel(contact.linkedin),
      href: contact.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: "GitHub",
      value: formatUrlLabel(contact.github),
      href: contact.github,
      icon: Github,
      external: true,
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
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left column: Direct contact channels */}
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                07. {contact.heading}
              </p>
              <h2
                id="contact-heading"
                className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 text-balance"
              >
                {contact.lead}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {contact.description}
              </p>

              <ul className="mt-8 space-y-3" aria-label="Direct contact links">
                {contactLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="group flex min-h-[48px] items-center gap-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 px-4 py-3 transition-colors duration-150 hover:border-blue-500/60 dark:hover:border-blue-400/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-600 dark:text-zinc-300 transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                            {item.label}
                          </span>
                          <span className="block truncate text-sm font-medium text-zinc-900 dark:text-zinc-100">
                            {item.value}
                          </span>
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right column: Mailto contact form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 sm:p-8"
              >
                <h3 className="font-display text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Send a message
                </h3>
                <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                  Submitting opens your default email client addressed to{" "}
                  <span className="font-mono text-xs text-zinc-800 dark:text-zinc-200">
                    {contact.email}
                  </span>
                  .
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder="Your name"
                      className="mt-1.5 block w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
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
                        if (errorMessage) setErrorMessage(null);
                      }}
                      placeholder="you@example.com"
                      className="mt-1.5 block w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship opportunity / Project collaboration"
                    className="mt-1.5 block w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-700 dark:text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errorMessage) setErrorMessage(null);
                    }}
                    placeholder="Write your message..."
                    className="mt-1.5 block w-full resize-y rounded-lg border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30"
                  />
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
                    Your email client should open shortly. If not,{" "}
                    <a
                      href={mailtoHref}
                      className="font-medium text-blue-600 dark:text-blue-400 underline underline-offset-2"
                    >
                      click here to open the draft
                    </a>
                    .
                  </p>
                )}

                <div className="mt-6">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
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
