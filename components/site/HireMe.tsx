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
        <div className="glass relative max-h-[90dvh] w-[min(92vw,540px)] overflow-y-auto rounded-[24px] p-6 text-ink sm:p-8">
          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close dialog"
            className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent hover:text-accent"
          >
            <IconClose className="h-4 w-4" />
          </button>

          <p className="label">Hire me</p>
          <h2 id="hire-title" className="display mt-3 pr-10 text-[28px] leading-[1.08] sm:text-[32px]">
            Let&rsquo;s build something reliable.
          </h2>
          <p id="hire-desc" className="mt-3 text-[14.5px] leading-relaxed text-muted">
            Open to any opportunity &mdash; full-time or freelance, remote or on-site in Egypt or
            abroad, and ready to relocate.
          </p>

          <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12.5px] text-faint">
            {profile.availability.map((item, index) => (
              <span key={item} className="inline-flex items-center gap-2">
                {index > 0 ? <span aria-hidden="true" className="h-1 w-1 rounded-full bg-faint" /> : null}
                {item}
              </span>
            ))}
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <a
              ref={sendRef}
              href={hireEmailHref("Project inquiry — via portfolio")}
              className="btn-primary w-full"
            >
              Send an email
              <IconArrowRight className="h-[17px] w-[17px]" />
            </a>
            <button type="button" onClick={copyEmail} className="btn-glass w-full">
              {copyState === "copied" ? (
                <IconCheck className="h-[17px] w-[17px] text-accent" />
              ) : (
                <IconCopy className="h-[17px] w-[17px]" />
              )}
              {copyState === "copied" ? "Email copied" : "Copy email"}
            </button>
            <p role="status" aria-live="polite" className="min-h-[1.1rem] font-mono text-[11px] text-accent">
              {copyState === "copied"
                ? `Copied ${profile.email}`
                : copyState === "failed"
                  ? `Could not copy automatically — the email is ${profile.email}`
                  : ""}
            </p>
          </div>

          <div className="mt-5 border-t border-line-soft pt-4">
            <p className="label">Or reach me directly</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px]">
              {directLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink transition hover:text-accent"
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
                  className="inline-flex items-center gap-1.5 text-ink transition hover:text-accent"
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

  const size =
    variant === "nav"
      ? "h-10 px-4 text-[13.5px]"
      : variant === "hero"
        ? "h-12 px-5 text-[14.5px]"
        : "h-12 px-5 text-[14.5px]";

  return (
    <button
      type="button"
      onClick={openDialog}
      aria-haspopup="dialog"
      aria-controls="hire-dialog"
      className={`btn-primary ${size} ${className}`}
    >
      Hire me
      <IconArrowRight className="h-4 w-4" />
    </button>
  );
}
