'use client';

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useLanguage } from '@/components/providers/language-provider';
import { getStackItems } from '@/lib/stack';
import { cn } from '@/lib/utils';

interface StackGridProps {
  stack: string[];
  title?: string;
  layout?: 'default' | 'project';
  inset?: boolean;
  className?: string;
}

export function StackGrid({
  stack,
  title = 'My Tools',
  layout = 'default',
  inset = false,
  className,
}: StackGridProps) {
  const { locale } = useLanguage();
  const isPt = locale === 'pt-BR';
  const stackItems = getStackItems(stack);
  const heading = (
    <h2 className="text-2xl leading-none" translate="no">
      {title === 'My Tools' && isPt
        ? 'Minhas ferramentas'
        : title === 'My stack' && isPt
          ? 'Minha stack'
          : title === 'Project stack' && isPt
            ? 'Stack do projeto'
            : title}
    </h2>
  );
  const list = (
    <ul className="flex flex-wrap items-center gap-4.25 lg:justify-between">
      {stackItems.map((item) => (
        <Tooltip key={item.name}>
          <TooltipTrigger asChild>
            <li
              className="group bg-muted flex size-25 shrink-0 items-center justify-center rounded-3xl"
              style={{ '--brand-color': item.color } as React.CSSProperties}
            >
              <item.Icon className="text-muted-foreground size-9 transition-colors group-hover:text-[var(--brand-color)]" />
            </li>
          </TooltipTrigger>
          <TooltipContent side="bottom">{item.name}</TooltipContent>
        </Tooltip>
      ))}
    </ul>
  );

  return (
    <section
      className={cn(
        'section-padding bigger-container space-y-10 notranslate',
        layout === 'project' && 'pt-0!',
        className,
      )}
      translate="no"
    >
      {inset ? (
        <div className="space-y-10 md:container">
          {heading}
          {list}
        </div>
      ) : (
        <>
          <div className="md:container">{heading}</div>
          {list}
        </>
      )}
    </section>
  );
}
