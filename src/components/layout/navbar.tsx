'use client';

import {
  GalleryVerticalEnd,
  Home,
  type LucideIcon,
  UserRound,
} from 'lucide-react';
import { motion } from 'motion/react';
import Link from 'next/link';

import { GitHubIcon, XIcon } from '@/components/icons';
import { LanguageToggle } from '@/components/layout/language-toggle';
import { useLanguage } from '@/components/providers/language-provider';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';

const MotionLink = motion.create(Link);

const iconVariants = {
  idle: { rotate: 0, scale: 1 },
  tap: { rotate: 12, scale: 1.1 },
};

const navItems: Array<{
  href: string;
  icon: LucideIcon;
  tooltip: string;
  ariaLabel: string;
}> = [
  {
    href: '/',
    icon: Home,
    tooltip: 'Home',
    ariaLabel: 'Home',
  },
  {
    href: '/projects',
    icon: GalleryVerticalEnd,
    tooltip: 'Projects',
    ariaLabel: 'Projects',
  },
  {
    href: '/about',
    icon: UserRound,
    tooltip: 'Profile',
    ariaLabel: 'Profile',
  },
];

const Navbar = () => {
  const { locale } = useLanguage();
  const isPt = locale === 'pt-BR';

  return (
    <header className="supports-backdrop-filter:bg-background/60 top-0 z-50 w-full backdrop-blur">
      <nav className="container mt-5 flex items-center justify-between gap-4 md:mt-8">
        {/* Left side - Icon buttons */}
        <div className="flex items-center gap-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.href}
                variant="muted"
                size="icon-lg"
                className="rounded-full"
                tooltip={
                  isPt
                    ? item.tooltip === 'Home'
                      ? 'Início'
                      : item.tooltip === 'Projects'
                        ? 'Projetos'
                        : 'Perfil'
                    : item.tooltip
                }
                asChild
              >
                <MotionLink
                  href={item.href}
                  aria-label={item.ariaLabel}
                  initial="idle"
                  whileTap="tap"
                >
                  <motion.div
                    variants={iconVariants}
                    transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                  >
                    <Icon className="size-5" />
                  </motion.div>
                </MotionLink>
              </Button>
            );
          })}
        </div>

        {/* Right side - Social links */}
        <div className="flex items-center gap-3">
          <LanguageToggle />
          <ThemeToggle />
          <Button
            variant="muted"
            size="icon-lg"
            className="xs:flex hidden rounded-full"
            tooltip={isPt ? 'Siga no X' : 'Follow us on X'}
            asChild
          >
            <MotionLink
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
              initial="idle"
              whileTap="tap"
            >
              <motion.div
                variants={iconVariants}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <XIcon className="size-[18px]" />
              </motion.div>
            </MotionLink>
          </Button>
          <Button
            variant="muted"
            size="lg"
            className="rounded-full ps-2! pe-4!"
            tooltip={isPt ? 'Dê uma estrela no GitHub' : 'Star us on GitHub'}
            asChild
          >
            <MotionLink
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Stars"
              initial="idle"
              whileTap="tap"
            >
              <motion.div
                variants={iconVariants}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                <GitHubIcon className="size-6" />
              </motion.div>
              <span className="notranslate text-sm leading-none" translate="no">
                11.2k
              </span>
            </MotionLink>
          </Button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
