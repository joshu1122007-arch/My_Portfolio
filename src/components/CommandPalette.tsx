import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Award,
  Code2,
  Compass,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  Moon,
  Search,
  Sun,
  UserPlus,
  X,
} from "lucide-react";
import { portfolioData } from "../data.js";
import { acquireBodyScrollLock } from "../lib/modal";
import { buildReferralIntro, copyTextToClipboard } from "../lib/referralIntro";
import { navigateTo, type RoutePath } from "../lib/router";
import { downloadAnthonyVCard } from "../lib/vcard";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onOpenResume: () => void;
}

interface CommandItem {
  id: string;
  group: "Pages" | "Projects" | "Actions";
  label: string;
  hint: string;
  keywords: string;
  icon: typeof Compass;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onOpenResume,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo<CommandItem[]>(() => {
    const go = (path: RoutePath) => {
      navigateTo(path);
      onClose();
    };

    const openExternal = (url: string) => {
      window.open(url, "_blank", "noopener,noreferrer");
      onClose();
    };

    return [
      {
        id: "nav-home",
        group: "Pages",
        label: "Overview",
        hint: "Route / · Shortcut H",
        keywords: "home overview hero portfolio",
        icon: Compass,
        run: () => go("/"),
      },
      {
        id: "nav-projects",
        group: "Pages",
        label: "Projects",
        hint: "BlogDex & Lifeline",
        keywords: "projects work builds blogdex lifeline",
        icon: Code2,
        run: () => go("/projects"),
      },
      {
        id: "nav-about",
        group: "Pages",
        label: "About & Experience",
        hint: "Background & HackVerse",
        keywords: "about profile bio reva university hackverse",
        icon: Compass,
        run: () => go("/about"),
      },
      {
        id: "nav-skills",
        group: "Pages",
        label: "Skills & Certifications",
        hint: "Python · DSA · IBM",
        keywords: "skills python dsa certifications udemy ibm",
        icon: Award,
        run: () => go("/skills"),
      },
      {
        id: "nav-education",
        group: "Pages",
        label: "Education",
        hint: "Academic Timeline",
        keywords: "education reva university school college puc",
        icon: Award,
        run: () => go("/education"),
      },
      {
        id: "nav-contact",
        group: "Pages",
        label: "Contact & Inquiry Builder",
        hint: "Route /contact · Shortcut C",
        keywords: "contact email phone internship message",
        icon: Mail,
        run: () => go("/contact"),
      },
      {
        id: "proj-blogdex-demo",
        group: "Projects",
        label: "BlogDex — Live Web App",
        hint: "blog-dex-self.vercel.app",
        keywords: "blogdex live demo react supabase translation",
        icon: ArrowRight,
        run: () => openExternal("https://blog-dex-self.vercel.app/"),
      },
      {
        id: "proj-blogdex-repo",
        group: "Projects",
        label: "BlogDex — GitHub Repository",
        hint: "Source Code",
        keywords: "blogdex github repository code",
        icon: Github,
        run: () =>
          openExternal("https://github.com/joshu1122007-arch/BlogDex"),
      },
      {
        id: "proj-lifeline-front",
        group: "Projects",
        label: "Lifeline — Frontend Repository",
        hint: "HackVerse 2.0",
        keywords: "lifeline healthcare hackathon frontend github",
        icon: Github,
        run: () =>
          openExternal("https://github.com/meghababu153-sudo/Lifeline-front"),
      },
      {
        id: "act-resume-preview",
        group: "Actions",
        label: "Preview Resume",
        hint: "Open structured CV modal",
        keywords: "resume cv preview summary",
        icon: FileText,
        run: () => {
          onClose();
          onOpenResume();
        },
      },
      {
        id: "act-resume-download",
        group: "Actions",
        label: "Download Resume PDF",
        hint: "Anthony_Joshua_L_Resume.pdf",
        keywords: "resume download pdf",
        icon: Download,
        run: () => {
          const link = document.createElement("a");
          link.href = portfolioData.hero.resumeCta.href;
          link.download = "Anthony_Joshua_L_Resume.pdf";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          onClose();
        },
      },
      {
        id: "act-save-vcard",
        group: "Actions",
        label: "Save Contact Card (.vcf)",
        hint: "Download vCard for phone or address book",
        keywords: "vcard vcf save contact phone address book",
        icon: UserPlus,
        run: () => {
          downloadAnthonyVCard();
          onClose();
        },
      },
      {
        id: "act-copy-referral",
        group: "Actions",
        label: "Copy Intro for Referrals",
        hint: "3-line bio, builds & links",
        keywords: "copy intro referral summary bio share",
        icon: Copy,
        run: () => {
          void copyTextToClipboard(buildReferralIntro());
          onClose();
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: "Copy Email Address",
        hint: portfolioData.contact.email,
        keywords: "copy email mail joshu1122007",
        icon: Mail,
        run: () => {
          void copyTextToClipboard(portfolioData.contact.email);
          onClose();
        },
      },
      {
        id: "act-github",
        group: "Actions",
        label: "Open GitHub Profile",
        hint: "github.com/joshu1122007-arch",
        keywords: "github profile code repos",
        icon: Github,
        run: () => openExternal(portfolioData.contact.github),
      },
      {
        id: "act-linkedin",
        group: "Actions",
        label: "Open LinkedIn Profile",
        hint: "anthony-joshua",
        keywords: "linkedin profile connect",
        icon: Linkedin,
        run: () => openExternal(portfolioData.contact.linkedin),
      },
      {
        id: "act-theme",
        group: "Actions",
        label:
          theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode",
        hint: "Shortcut N",
        keywords: "theme dark light mode appearance",
        icon: theme === "dark" ? Sun : Moon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];
  }, [onClose, onOpenResume, onToggleTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      setSelectedIndex(0);
      return;
    }

    const releaseScrollLock = acquireBodyScrollLock();

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    return () => {
      releaseScrollLock();
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev + 1) % filtered.length : 0
        );
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0
            ? (prev - 1 + filtered.length) % filtered.length
            : 0
        );
      } else if (event.key === "Enter") {
        const target = filtered[selectedIndex];
        if (target) {
          event.preventDefault();
          target.run();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [filtered, onClose, open, selectedIndex]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 px-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-spring w-full max-w-xl overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] text-zinc-900 dark:text-zinc-100 shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 px-4 py-3">
          <Search
            className="h-4 w-4 shrink-0 text-red-600 dark:text-red-500"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a page, project, resume, or action..."
            aria-label="Search portfolio commands"
            className="w-full bg-transparent text-sm text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded border border-zinc-200 dark:border-zinc-800 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center font-mono text-xs text-zinc-500 dark:text-zinc-400">
              No matching commands found.
            </p>
          ) : (
            <ul role="listbox" aria-label="Available commands" className="space-y-1">
              {filtered.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === selectedIndex;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={item.run}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-red-600/10 text-zinc-950 dark:text-zinc-50 border border-red-500/40"
                          : "border border-transparent text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900/60"
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${
                            isSelected
                              ? "border-red-500/50 bg-red-600/15 text-red-600 dark:text-red-400"
                              : "border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400"
                          }`}
                        >
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-sm font-medium">
                            {item.label}
                          </span>
                          <span className="block truncate font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                            {item.hint}
                          </span>
                        </span>
                      </span>

                      <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 shrink-0">
                        {item.group}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800 px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          <span>↑↓ Navigate · ↵ Open · Esc Close</span>
          <span>Shortcuts: H Home · C Contact · N Theme</span>
        </div>
      </div>
    </div>
  );
}
