import Link from 'next/link';

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link href="/">
      <div className={className}>
        <img
          src="/images/logo/black.svg"
          alt="Gabo logo"
          width={140}
          height={39}
          className="block dark:hidden"
        />
        <img
          src="/images/logo/white.svg"
          alt="Gabo logo"
          width={140}
          height={39}
          className="hidden dark:block"
        />
      </div>
    </Link>
  );
};

export default Logo;
