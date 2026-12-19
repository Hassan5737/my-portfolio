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
  sizes = "(min-width: 1024px) 540px, 92vw",
  priority = false,
  className = "",
  imageClassName = "",
}: BrowserFrameProps) {
  return (
    <div className={`overflow-hidden rounded-[16px] border border-line bg-surface ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-line-soft px-3.5 py-2.5">
        <span className="truncate font-mono text-[11px] text-faint">{displayHost(url)}</span>
        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[10.5px] text-faint">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />
          live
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
  sizes = "(min-width: 1024px) 240px, 62vw",
  className = "",
}: PhoneFrameProps) {
  return (
    <div
      className={`relative mx-auto w-full max-w-[240px] rounded-[30px] border border-line bg-surface p-1.5 shadow-[var(--shadow-card)] ${className}`}
    >
      <div className="relative aspect-[780/1688] overflow-hidden rounded-[24px] border border-line-soft bg-raised">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}
