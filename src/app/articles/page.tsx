import { getServerLocale } from '@/lib/i18n.server';

export default async function ArticlesPage() {
  const locale = await getServerLocale();
  const isPt = locale === 'pt-BR';

  return (
    <>
      <section className="hero-padding container flex flex-col gap-5">
        <h1 className="text-3xl md:text-4xl">
          {isPt ? 'Artigos e anotacoes' : 'Articles & notes'}
        </h1>
        <p className="text-muted-foreground text-lg leading-none">
          {isPt
            ? 'Os artigos estao indisponiveis no momento.'
            : 'Articles are currently unavailable.'}
        </p>
      </section>
    </>
  );
}
