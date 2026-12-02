'use client';

import { motion, useInView } from 'motion/react';
import Link from 'next/link';
import { useRef } from 'react';


const Footer = () => {
  const graphRef = useRef(null);
  const isInView = useInView(graphRef, { once: true, margin: '-100px' });

  return (
    <footer className="section-padding container space-y-37.5 pb-16!">
      <div className="flex justify-center">
        <Link
          href="mailto:gabo04.office@gmail.com"
          className="link-underline text-lg"
        >
          gabo04.office@gmail.com
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
