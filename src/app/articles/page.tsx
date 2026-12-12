import { LocaleText } from '@/components/locale-text';

export default function ArticlesPage() {
  return (
    <section className="hero-padding container flex flex-col gap-5">
      <LocaleText
        as="h1"
        className="text-3xl md:text-4xl"
        en="Articles & notes"
        pt="Artigos e anotacoes"
      />
      <LocaleText
        as="p"
        className="text-muted-foreground text-lg leading-none"
        en="Articles are currently unavailable."
        pt="Os artigos estao indisponiveis no momento."
      />
    </section>
  );
}
