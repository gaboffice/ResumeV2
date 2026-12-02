'use client';

import { Check, Copy, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';

import { useLanguage } from '@/components/providers/language-provider';
import { cn } from '@/lib/utils';

function parseBrowserUrl(raw: string) {
  try {
    const href = raw.startsWith('http') ? raw : `https://${raw}`;
    const parsed = new URL(href);
    const host = parsed.hostname.replace(/^www\./, '');
    const path =
      parsed.pathname === '/' ? '' : `${parsed.pathname}${parsed.search}`;
    return { host, path, href: parsed.href, label: `${host}${path}` };
  } catch {
    const label = raw.replace(/^https?:\/\//, '').replace(/\/$/, '');
    return { host: label, path: '', href: raw, label };
  }
}

interface ProjectHeroBrowserFrameProps {
  url: string;
  children: React.ReactNode;
  contentClassName?: string;
}

export function ProjectHeroBrowserFrame({
  url,
  children,
  contentClassName,
}: ProjectHeroBrowserFrameProps) {
  const { locale } = useLanguage();
  const isPt = locale === 'pt-BR';
  const { href, label } = useMemo(() => parseBrowserUrl(url), [url]);
  const [typedLabel, setTypedLabel] = useState(label);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (reduceMotion) {
      setTypedLabel(label);
      return;
    }

    setTypedLabel('');
    const totalMs = Math.min(600, Math.max(220, label.length * 28));
    const stepMs = totalMs / label.length;
    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setTypedLabel(label.slice(0, index));
      if (index >= label.length) {
        window.clearInterval(timer);
      }
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [label]);

  const onCopy = async (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    try {
      await navigator.clipboard.writeText(href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const slashIndex = typedLabel.indexOf('/');
  const displayHost =
    slashIndex === -1 ? typedLabel : typedLabel.slice(0, slashIndex);
  const displayPath = slashIndex === -1 ? '' : typedLabel.slice(slashIndex);

  return (
    <div className="bg-card overflow-hidden rounded-[14px] border shadow-none">
      <div className="group/bar bg-muted grid h-[38px] place-items-center border-b">
        <div className="flex max-w-[min(100%,28rem)] items-center gap-1 px-3">
          <Link
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            title={label}
            className="group text-foreground hover:bg-card flex min-w-0 items-center gap-1.5 rounded-full border bg-card px-3.5 py-1 text-[12.5px] leading-none transition-colors"
          >
            <span className="min-w-0 truncate">
              <span>{displayHost || '\u00a0'}</span>
              {displayPath ? (
                <span className="text-muted-foreground">{displayPath}</span>
              ) : null}
            </span>
            <ExternalLink
              aria-hidden
              className="text-muted-foreground size-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
            />
          </Link>
          <button
            type="button"
            onClick={onCopy}
            className="text-muted-foreground hover:text-foreground hover:bg-card rounded-full border border-transparent p-1 opacity-0 transition-[color,opacity] group-hover/bar:opacity-100"
            aria-label={isPt ? 'Copiar URL' : 'Copy URL'}
          >
            {copied ? (
              <Check className="size-3" />
            ) : (
              <Copy className="size-3" />
            )}
          </button>
        </div>
      </div>
      <div className={cn('bg-muted relative', contentClassName)}>{children}</div>
    </div>
  );
}