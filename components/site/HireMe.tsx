"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { hireEmailHref, profile } from "@/data/profile";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconClose,
  IconCopy,
  IconGitHub,
  IconLinkedIn,
  IconMail,
  IconMedium,
} from "@/components/ui/icons";

interface HireMeContextValue {
  openDialog: () => void;
}

const HireMeContext = createContext<HireMeContextValue | null>(null);

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const directLinks = [
  { label: "LinkedIn", href: profile.socials[1].href, Icon: IconLinkedIn },
  { label: "GitHub", href: profile.socials[0].href, Icon: IconGitHub },
  { label: "Medium", href: profile.socials[2].href, Icon: IconMedium },
];

type CopyState = "idle" | "copied" | "failed";

export function HireMeProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const sendRef = useRef<HTMLAnchorElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<number | undefined>(undefined);
  const [open, setOpen] = useState(false);
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const openDialog = useCallback(() => {
    triggerRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setCopyState("idle");
    setOpen(true);
  }, []);

  const closeDialog = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
    document.documentElement.classList.remove("overflow-hidden");
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      document.documentElement.classList.add("overflow-hidden");
      if (!dialog.open) dialog.showModal();
      const frame = window.requestAnimationFrame(() => sendRef.current?.focus());
      return () => window.cancelAnimationFrame(frame);
    }
    if (dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const handleBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) closeDialog();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== "Tab") return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === dialog)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const copyEmail = async () => {
    const text = profile.email;
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      }
    } catch {
      copied = false;
    }
    if (!copied) {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-1000px";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      document.body.removeChild(area);
    }
    setCopyState(copied ? "copied" : "failed");
    window.clearTimeout(timerRef.current);
    if (copied) {
      timerRef.current = window.setTimeout(() => setCopyState("idle"), 2800);
    }
  };

  return (
    <HireMeContext.Provider value={{ openDialog }}>
      {children}

      <dialog
        ref={dialogRef}
        id="hire-dialog"
        className="hire-dialog"
        aria-labelledby="hire-title"
        aria-describedby="hire-desc"
        onClose={handleClose}
        onClick={handleBackdrop}
        onKeyDown={handleKeyDown}
      >
        <div className="edge-gradient relative max-h-[90dvh] w-[min(92vw,560px)] overflow-y-auto rounded-[3px] border border-line bg-surface p-6 text-ink shadow-[0_40px_120px_-30px_rgba(4,3,10,0.95)] sm:p-9">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-6 w-6 border-l border-t border-accent"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-6 w-6 border-b border-r border-accent"
          />

          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close dialog"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-line text-muted transition hover:border-accent/60 hover:text-accent"
          >
            <IconClose className="h-4 w-4" />
          </button>

          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
            Hire me
          </p>
          <h2
            id="hire-title"
            className="mt-3 pr-10 font-serif text-[34px] leading-[1.04] sm:text-[42px]"
          >
            Let&rsquo;s build something reliable.
          </h2>
          <p id="hire-desc" className="mt-4 text-[15px] leading-relaxed text-muted">
            Open to any opportunity &mdash; full-time or freelance, remote or on-site in Egypt or
            abroad, and ready to relocate.
          </p>

          <ul aria-label="Availability" className="mt-6 flex flex-wrap gap-2">
            {profile.availability.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 border border-line px-3 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-ink"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3">
            <a
              ref={sendRef}
              href={hireEmailHref("Project inquiry — via portfolio")}
              className="btn-accent min-h-[54px] px-6 text-[14px] tracking-[0.16em]"
            >
              Send an email
              <IconArrowRight className="h-[18px] w-[18px]" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="btn-outline min-h-[54px] px-6 text-[13px]"
            >
              {copyState === "copied" ? (
                <IconCheck className="h-[18px] w-[18px] text-accent" />
              ) : (
                <IconCopy className="h-[18px] w-[18px]" />
              )}
              {copyState === "copied" ? "Email copied" : "Copy email"}
            </button>
            <p
              role="status"
              aria-live="polite"
              className="min-h-[1.1rem] font-mono text-[11px] tracking-[0.04em] text-accent"
            >
              {copyState === "copied"
                ? `Copied ${profile.email} to clipboard`
                : copyState === "failed"
                  ? `Could not copy automatically — email is ${profile.email}`
                  : ""}
            </p>
          </div>

          <div className="mt-6 border-t border-line pt-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-faint">
              Or reach me directly
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {directLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-ink transition hover:text-accent"
                  >
                    <Icon className="h-4 w-4 text-muted" />
                    {label}
                    <IconArrowUpRight className="h-3.5 w-3.5 text-faint" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={hireEmailHref("Project inquiry — via portfolio")}
                  className="inline-flex items-center gap-2 text-ink transition hover:text-accent"
                >
                  <IconMail className="h-4 w-4 text-muted" />
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </dialog>
    </HireMeContext.Provider>
  );
}

interface HireMeButtonProps {
  variant?: "nav" | "hero" | "inline";
  className?: string;
}

export function HireMeButton({ variant = "nav", className = "" }: HireMeButtonProps) {
  const context = useContext(HireMeContext);
  const openDialog = context?.openDialog;

  if (variant === "hero") {
    return (
      <button
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        aria-controls="hire-dialog"
        className={`btn-accent shimmer min-h-[60px] px-7 text-[15px] tracking-[0.18em] sm:px-9 sm:text-[16px] ${className}`}
      >
        Hire me
        <IconArrowRight className="h-5 w-5" />
      </button>
    );
  }

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        aria-controls="hire-dialog"
        className={`btn-accent shimmer min-h-[52px] px-7 text-[13px] tracking-[0.16em] ${className}`}
      >
        Hire me
        <IconArrowRight className="h-4 w-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={openDialog}
      aria-haspopup="dialog"
      aria-controls="hire-dialog"
      className={`btn-accent shimmer min-h-[44px] px-4 py-2 text-[11px] tracking-[0.16em] sm:px-5 sm:text-[12px] ${className}`}
    >
      Hire me
    </button>
  );
}
