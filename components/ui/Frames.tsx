import Image from "next/image";

function displayHost(url: string): string {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

interface BrowserFrameProps {
  src: string;
  alt: string;
  url: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  imageClassName?: string;
}

export function BrowserFrame({
  src,
  alt,
  url,
  sizes = "(min-width: 1024px) 620px, 92vw",
  priority = false,
  className = "",
  imageClassName = "",
}: BrowserFrameProps) {
  return (
    <div
      className={`edge-gradient overflow-hidden rounded-[5px] border border-line bg-surface ${className}`}
    >
      <div className="flex items-center gap-3 border-b border-line bg-[#0a0813] px-3.5 py-2.5 sm:px-4">
        <span aria-hidden="true" className="flex shrink-0 gap-1.5">
          <span className="h-2 w-2 rounded-full bg-ink/20" />
          <span className="h-2 w-2 rounded-full bg-ink/15" />
          <span className="h-2 w-2 rounded-full bg-accent/60" />
        </span>
        <span className="flex min-w-0 flex-1 items-center gap-1.5 overflow-hidden rounded-[2px] border border-line-soft bg-bg/70 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.02em] text-faint">
          <span className="text-accent/80">https://</span>
          <span className="truncate">{displayHost(url)}</span>
        </span>
        <span aria-hidden="true" className="hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.16em] text-faint sm:inline">
          Live
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-raised">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={`object-cover object-top ${imageClassName}`}
        />
      </div>
    </div>
  );
}

interface PhoneFrameProps {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
}

export function PhoneFrame({
  src,
  alt,
  sizes = "(min-width: 1024px) 260px, 62vw",
  className = "",
}: PhoneFrameProps) {
  return (
    <div
      className={`edge-gradient relative mx-auto w-full max-w-[258px] rounded-[2.1rem] border border-ink/15 bg-[#06050b] px-2 pb-2.5 pt-7 shadow-[0_36px_80px_-28px_rgba(2,1,8,0.95)] ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-3 h-[5px] w-14 -translate-x-1/2 rounded-full bg-ink/20"
      />
      <div className="relative aspect-[780/1688] overflow-hidden rounded-[1.55rem] border border-line bg-raised">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}
