'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';

import { useLanguage } from '@/components/providers/language-provider';
import { cn } from '@/lib/utils';



const skills = [
  'Visual design & layout systems',
  'Design systems & component libraries (Figma)',
  'Typography, color & visual hierarchy',
  'Responsive & mobile-first UI',
  'Interaction design & micro-interactions',
  'Accessibility (WCAG) & inclusive design',
  'User research & usability testing',
  'Information architecture & user flows',
  'Prototyping & high-fidelity mockups',
  'Design handoff & dev collaboration',
];

const experiences = [
  {
    company: 'Oper',
    href: 'https://useoper.com/',
    role: 'Generalist Product Designer',
    period: '02/2026 - present',
    skills: [1, 2, 7, 8, 9, 4, 3],
  },
  {
    company: 'VRIB',
    href: 'https://vrib.bb/',
    role: 'UI Designer - Image layout',
    period: '05/2025 - 08/2025',
    skills: [0, 2, 3, 4, 7, 8, 1],
  },
  {
    company: 'Mike scales',
    href: '/projects/mikescales',
    role: 'UI/UX Designer - Home page',
    period: '02/2026 - 04/2026',
    skills: [0, 1, 2, 3, 4, 8],
  },
  {
    company: 'CloQ',
    href: 'https://cloq.app/',
    role: 'Interaction design alongside the lead designer',
    period: '01/2026 - 02/2026 ––– 05/2026 - 07/2026',
    skills: [0, 3, 4, 8, 9],
  },
  {
    company: 'All my work',
    href: '/projects',
    role: '',
    period: '',
    skills: [0],
  },
];

const Experience = () => {
  const { locale } = useLanguage();
  const isPt = locale === 'pt-BR';
  const [hoveredSkills, setHoveredSkills] = useState<number[] | null>(null);

  return (
    <section className="section-padding container space-y-10">
      <h2 className="text-2xl leading-none">{isPt ? 'Experiencia' : 'Experience'}</h2>

      <div className="grid gap-10 md:grid-cols-2">
        <ul className="space-y-10">
          {experiences.map((exp) => (
            <li key={exp.company} className="text-lg leading-none">
              <motion.div
                className="pointer-events-none"
                initial="idle"
                whileHover="hover"
                onHoverStart={() => setHoveredSkills(exp.skills)}
                onHoverEnd={() => setHoveredSkills(null)}
              >
                <motion.div
                  className="pointer-events-auto inline-block"
                  variants={{
                    idle: { x: 0 },
                    hover: { x: 8 },
                  }}
                  transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                >
                  <Link
                    href={exp.href}
                    target={exp.href.startsWith('http') ? '_blank' : undefined}
                    rel={
                      exp.href.startsWith('http')
                        ? 'noopener noreferrer'
                        : undefined
                    }
                    className="link-underline notranslate inline-block"
                    translate="no"
                  >
                    {exp.company}
                  </Link>
                </motion.div>
                <motion.p
                  className="text-muted-foreground mt-4"
                  variants={{
                    idle: { x: 0, opacity: 0.7 },
                    hover: { x: 8, opacity: 1 },
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 25,
                    delay: 0.02,
                  }}
                >
                  {exp.role}
                </motion.p>
                <motion.p
                  className="text-muted-foreground mt-4"
                  variants={{
                    idle: { x: 0, opacity: 0.7 },
                    hover: { x: 8, opacity: 1 },
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 25,
                    delay: 0.04,
                  }}
                >
                  {exp.period}
                </motion.p>
              </motion.div>
            </li>
          ))}
        </ul>

        <div className="space-y-4 text-lg leading-none">
          <p>{isPt ? 'Habilidades' : 'Skills'}</p>
          <ul className="space-y-4">
            {skills.map((skill, index) => (
              <li
                key={skill}
                className={cn(
                  'transition-all duration-300',
                  hoveredSkills === null
                    ? 'text-muted-foreground'
                    : hoveredSkills.includes(index)
                      ? 'text-foreground'
                      : 'text-muted-foreground/40',
                )}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
