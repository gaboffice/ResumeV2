'use client';

import Image from 'next/image';

import { useLanguage } from '@/components/providers/language-provider';
import { Card } from '@/components/ui/card';

const AboutHero = () => {
  const { locale } = useLanguage();
  const isPt = locale === 'pt-BR';

  return (
    <section className="hero-padding notranslate pb-12.5 md:pb-15 lg:pb-18.75" translate="no">
      <div className="container">
        <h1 className="text-3xl md:text-4xl">{isPt ? 'Sobre mim' : 'About me'}</h1>
      </div>

      <div className="bigger-container hero-padding">
        <Card className="relative aspect-video overflow-hidden p-0">
          <Image
            src="/images/home/avatar.webp"
            alt="Person working on laptop"
            fill
            className="object-cover"
            priority
          />
        </Card>
      </div>

      <div className="container space-y-10">
        <h2 className="text-2xl">{isPt ? 'Historia' : 'Story'}</h2>

        <div className="text-muted-foreground space-y-8 text-lg">
          {isPt ? (
            <>
              <p>
                Trabalho com codigo ha varios anos, atuando tanto no frontend
                quanto no backend. Meu foco e criar produtos que equilibram
                design limpo, arquitetura solida e uma excelente experiencia de
                uso.
              </p>
              <p>
                Valorizo clareza, simplicidade e capricho, nao apenas no codigo,
                mas em como as coisas se sentem ao usar. Gosto de ferramentas
                leves e flexiveis e acredito que os melhores produtos sao os que
                nao atrapalham o usuario.
              </p>
              <p>
                Sou desenvolvedor full-stack e adoro transformar ideias em
                produtos reais e funcionais. Gosto dos detalhes que deixam o
                software mais rapido, humano e bem pensado.
              </p>
            </>
          ) : (
            <>
              <p>
                I&apos;ve been writing code for several years now, working
                across both frontend and backend. My focus is on creating
                products that balance clean design, solid architecture, and
                great user experience.
              </p>
              <p>
                I care about clarity, simplicity, and craftsmanship — not just
                in code, but in how things feel to use. I like tools that are
                lightweight and flexible, and I believe that the best products
                are the ones that stay out of the user&apos;s way.
              </p>
              <p>
                Hey — I&apos;m John, a full-stack developer who loves turning
                ideas into real, working products. I enjoy the craft of building
                — the small details that make software feel thoughtful, fast,
                and alive.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
