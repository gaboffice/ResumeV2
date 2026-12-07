'use client';

import { useMemo, useState, type KeyboardEvent } from 'react';

import { useLanguage } from '@/components/providers/language-provider';
import { Button } from '@/components/ui/button';
import { CONTACT_EMAIL, SOCIAL_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils';

type Choice = { id: string; label: string };

type Field = {
  id: string;
  label: string;
  placeholder: string;
  type?: 'text' | 'email' | 'url';
  required?: boolean;
};

type Step =
  | { id: string; kind: 'fields'; title: string; fields: Field[] }
  | {
      id: string;
      kind: 'text';
      title: string;
      placeholder: string;
      required?: boolean;
    }
  | { id: string; kind: 'single'; title: string; options: Choice[] }
  | {
      id: string;
      kind: 'multi';
      title: string;
      hint: string;
      options: Choice[];
    };

type Answers = Record<string, string | string[]>;

const text = (value: Answers, id: string) =>
  typeof value[id] === 'string' ? value[id] : '';

const list = (value: Answers, id: string) =>
  Array.isArray(value[id]) ? value[id] : [];

function steps(isPt: boolean): Step[] {
  const t = (en: string, pt: string) => (isPt ? pt : en);

  return [
    {
      id: 'who',
      kind: 'fields',
      title: t('Who is this for?', 'Identificação'),
      fields: [
        {
          id: 'product',
          label: t('Product or company', 'Produto ou empresa'),
          placeholder: t('CloQ, Oper…', 'CloQ, Oper…'),
          required: true,
        },
        {
          id: 'name',
          label: t('Your name', 'Seu nome'),
          placeholder: t('Your name', 'Seu nome'),
          required: true,
        },
        {
          id: 'email',
          label: t('Email', 'E-mail'),
          placeholder: 'you@company.com',
          type: 'email',
          required: true,
        },
      ],
    },
    {
      id: 'url',
      kind: 'text',
      title: t(
        'Where does the product live today?',
        'Onde o produto vive hoje?',
      ),
      placeholder: t(
        'URL, or “it does not exist yet”',
        'URL, ou “ainda não existe”',
      ),
      required: true,
    },
    {
      id: 'does',
      kind: 'text',
      title: t(
        'What does it do, in one or two sentences?',
        'O que ele faz, em uma ou duas frases?',
      ),
      placeholder: t('Who it helps, and how', 'Quem ajuda, e como'),
      required: true,
    },
    {
      id: 'audience',
      kind: 'text',
      title: t(
        'Who is the main person using it?',
        'Quem é a pessoa que mais usa?',
      ),
      placeholder: t(
        'Role, context, what they are trying to finish',
        'Função, contexto, o que ela precisa concluir',
      ),
      required: true,
    },
    {
      id: 'goal',
      kind: 'single',
      title: t(
        'What should this work mainly do?',
        'O que este trabalho precisa fazer primeiro?',
      ),
      options: [
        { id: 'contacts', label: t('Bring in conversations', 'Gerar conversas') },
        { id: 'sell', label: t('Sell', 'Vender') },
        {
          id: 'explain',
          label: t('Explain the product', 'Explicar o produto'),
        },
        { id: 'brand', label: t('Sharpen the brand', 'Fortalecer a marca') },
        {
          id: 'product-ui',
          label: t('Design the product UI', 'Desenhar a UI do produto'),
        },
        { id: 'other', label: t('Something else', 'Outro') },
      ],
    },
    {
      id: 'problems',
      kind: 'multi',
      title: t(
        'What is getting in the way today?',
        'O que está no caminho hoje?',
      ),
      hint: t('Choose every one that fits.', 'Escolha todas que couberem.'),
      options: [
        { id: 'dated', label: t('The design feels dated', 'Design desatualizado') },
        {
          id: 'nav',
          label: t('People get lost', 'Dificuldade de navegação'),
        },
        {
          id: 'conversion',
          label: t('Visits do not turn into action', 'Falta de conversões'),
        },
        {
          id: 'mobile',
          label: t('It fails on a phone', 'Não funciona bem no celular'),
        },
        { id: 'slow', label: t('It is slow', 'Demora para carregar') },
        {
          id: 'unclear',
          label: t('The product is hard to understand', 'O produto é difícil de entender'),
        },
        { id: 'other', label: t('Something else', 'Outro') },
      ],
    },
    {
      id: 'keep',
      kind: 'text',
      title: t(
        'What already works and should stay?',
        'O que funciona e deve ficar?',
      ),
      placeholder: t(
        'A flow, a tone, a page, a constraint',
        'Um fluxo, um tom, uma página, uma restrição',
      ),
      required: true,
    },
    {
      id: 'action',
      kind: 'single',
      title: t(
        'What is the one action a visitor should take?',
        'Qual é a ação mais importante para quem chega?',
      ),
      options: [
        { id: 'contact', label: t('Get in touch', 'Entrar em contato') },
        { id: 'quote', label: t('Ask for a quote', 'Solicitar orçamento') },
        { id: 'buy', label: t('Buy', 'Comprar') },
        { id: 'book', label: t('Book a conversation', 'Agendar uma conversa') },
        { id: 'use', label: t('Start using the product', 'Começar a usar o produto') },
        { id: 'other', label: t('Something else', 'Outro') },
      ],
    },
    {
      id: 'needs',
      kind: 'multi',
      title: t(
        'What has to exist in the work?',
        'O que não pode faltar no trabalho?',
      ),
      hint: t('Choose every one that fits.', 'Escolha todas que couberem.'),
      options: [
        { id: 'whatsapp', label: 'WhatsApp' },
        { id: 'schedule', label: t('Scheduling', 'Agendamento') },
        { id: 'store', label: t('Store', 'Loja') },
        { id: 'form', label: t('A form', 'Formulário') },
        { id: 'blog', label: 'Blog' },
        {
          id: 'app',
          label: t('Product screens', 'Telas do produto'),
        },
        { id: 'system', label: t('A design system', 'Design system') },
        { id: 'other', label: t('Something else', 'Outro') },
      ],
    },
    {
      id: 'detail',
      kind: 'text',
      title: t(
        'Anything else the screens or pages must include?',
        'Mais algum detalhe de telas ou páginas?',
      ),
      placeholder: t('Optional', 'Opcional'),
    },
    {
      id: 'assets',
      kind: 'multi',
      title: t(
        'What can you hand me on day one?',
        'O que você já tem para o projeto?',
      ),
      hint: t('Choose every one that fits.', 'Escolha todas que couberem.'),
      options: [
        { id: 'logo', label: 'Logo' },
        {
          id: 'identity',
          label: t('Visual identity', 'Identidade visual'),
        },
        { id: 'copy', label: t('Copy', 'Textos') },
        { id: 'images', label: t('Images', 'Imagens') },
        { id: 'research', label: t('Research or specs', 'Pesquisa ou specs') },
        { id: 'none', label: t('Nothing yet', 'Nenhum ainda') },
        { id: 'other', label: t('Something else', 'Outro') },
      ],
    },
    {
      id: 'refs',
      kind: 'fields',
      title: t('References', 'Referências'),
      fields: [
        {
          id: 'ref1',
          label: t('A product or site you like', 'Um produto ou site que você gosta'),
          placeholder: 'https://',
        },
        {
          id: 'ref1why',
          label: t('What should I steal from it?', 'O que devo aproveitar dele?'),
          placeholder: t('Pace, type, density, tone…', 'Ritmo, tipo, densidade, tom…'),
        },
        {
          id: 'ref2',
          label: t('A second one, if you have it', 'Um segundo, se tiver'),
          placeholder: 'https://',
        },
        {
          id: 'ref2why',
          label: t('What should I steal from it?', 'O que devo aproveitar dele?'),
          placeholder: t('Optional', 'Opcional'),
        },
      ],
    },
    {
      id: 'timing',
      kind: 'text',
      title: t('When do you want this in hand?', 'Qual é o prazo desejado?'),
      placeholder: t('A month, a quarter, before a launch', 'Um mês, um trimestre, antes de um lançamento'),
      required: true,
    },
    {
      id: 'deadline',
      kind: 'text',
      title: t(
        'Is there a date that cannot move?',
        'Existe alguma data obrigatória?',
      ),
      placeholder: t('A date, or “no”', 'Uma data, ou “não”'),
      required: true,
    },
    {
      id: 'budget',
      kind: 'single',
      title: t(
        'What range are you planning to invest?',
        'Qual é a faixa de investimento prevista?',
      ),
      options: [
        { id: 'to-3', label: t('Up to R$3,000', 'Até R$3.000') },
        { id: '3-to-8', label: t('R$3,001 to R$8,000', 'De R$3.001 a R$8.000') },
        { id: 'over-8', label: t('Above R$8,000', 'Acima de R$8.000') },
        { id: 'open', label: t('Not defined yet', 'Ainda não definido') },
        { id: 'other', label: t('Something else', 'Outro') },
      ],
    },
  ];
}

function labelFor(options: Choice[], id: string) {
  return options.find((option) => option.id === id)?.label ?? id;
}

function canContinue(step: Step, answers: Answers) {
  if (step.kind === 'fields') {
    return step.fields.every((field) => {
      if (!field.required) return true;
      const value = text(answers, field.id).trim();
      if (!value) return false;
      if (field.type === 'email') return value.includes('@') && value.includes('.');
      return true;
    });
  }

  if (step.kind === 'text') {
    if (!step.required) return true;
    return text(answers, step.id).trim().length > 0;
  }

  if (step.kind === 'single') return Boolean(text(answers, step.id));
  return list(answers, step.id).length > 0;
}

function briefingBody(flow: Step[], answers: Answers) {
  return flow
    .map((step) => {
      if (step.kind === 'fields') {
        const lines = step.fields
          .map((field) => `${field.label}: ${text(answers, field.id).trim() || '—'}`)
          .join('\n');
        return `${step.title}\n${lines}`;
      }

      if (step.kind === 'text') {
        return `${step.title}\n${text(answers, step.id).trim() || '—'}`;
      }

      if (step.kind === 'single') {
        const selected = text(answers, step.id);
        return `${step.title}\n${selected ? labelFor(step.options, selected) : '—'}`;
      }

      const selected = list(answers, step.id)
        .map((id) => labelFor(step.options, id))
        .join(', ');
      return `${step.title}\n${selected || '—'}`;
    })
    .join('\n\n');
}

export function WorkBriefing() {
  const { locale } = useLanguage();
  const isPt = locale === 'pt-BR';
  const flow = useMemo(() => steps(isPt), [isPt]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [sent, setSent] = useState(false);

  const step = flow[index];
  const ready = step ? canContinue(step, answers) : false;
  const last = index === flow.length - 1;

  const setText = (id: string, value: string) => {
    setAnswers((current) => ({ ...current, [id]: value }));
  };

  const toggle = (id: string, optionId: string, single: boolean) => {
    setAnswers((current) => {
      if (single) return { ...current, [id]: optionId };
      const selected = list(current, id);
      const next = selected.includes(optionId)
        ? selected.filter((item) => item !== optionId)
        : [...selected, optionId];
      return { ...current, [id]: next };
    });
  };

  const continueStep = () => {
    if (!step || !ready) return;

    if (!last) {
      setIndex((current) => current + 1);
      return;
    }

    const product = text(answers, 'product').trim() || 'Project';
    const subject = encodeURIComponent(`Project briefing — ${product}`);
    const body = encodeURIComponent(briefingBody(flow, answers));
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (!step || sent) return;

    if ((step.kind === 'single' || step.kind === 'multi') && /^[a-z]$/i.test(event.key)) {
      const option = step.options[event.key.toUpperCase().charCodeAt(0) - 65];
      if (!option) return;
      event.preventDefault();
      toggle(step.id, option.id, step.kind === 'single');
      return;
    }

    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      continueStep();
    }
  };

  if (sent) {
    return (
      <div
      className="notranslate mx-auto flex min-h-[60vh] max-w-xl flex-col items-start justify-center gap-8"
      translate="no"
    >
        <p className="text-2xl leading-snug md:text-3xl">
          {isPt
            ? 'Obrigado. O briefing abre no seu e-mail para eu receber as respostas e alinhar o escopo. Se faltar alguma coisa, eu respondo.'
            : 'Thanks. The briefing opens in your email so I can read it and line up the scope. If something is missing, I will write back.'}
        </p>
        <div className="flex items-center gap-3">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="link-underline text-lg"
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.name}
            </a>
          ))}
        </div>
        <Button type="button" variant="muted" onClick={() => setSent(false)}>
          {isPt ? 'Rever respostas' : 'Review answers'}
        </Button>
      </div>
    );
  }

  if (!step) return null;

  return (
    <div
      className="notranslate mx-auto flex min-h-[60vh] max-w-2xl flex-col justify-center gap-8"
      translate="no"
      onKeyDown={onKeyDown}
    >
      <p className="text-muted-foreground text-sm">
        {String(index + 1).padStart(2, '0')} / {String(flow.length).padStart(2, '0')}
      </p>

      <div className="space-y-6">
        <h1 className="flex items-start gap-3 text-2xl leading-snug md:text-3xl">
          <span className="bg-muted mt-1 flex size-7 shrink-0 items-center justify-center rounded-md text-sm">
            {index + 1}
          </span>
          {step.title}
        </h1>

        {step.kind === 'fields' && (
          <div className="space-y-6">
            {step.fields.map((field) => (
              <label key={field.id} className="block space-y-2">
                <span className="text-base">{field.label}</span>
                <input
                  value={text(answers, field.id)}
                  onChange={(event) => setText(field.id, event.target.value)}
                  type={field.type ?? 'text'}
                  placeholder={field.placeholder}
                  className="placeholder:text-muted-foreground w-full border-b bg-transparent py-2 text-lg outline-none"
                />
              </label>
            ))}
          </div>
        )}

        {step.kind === 'text' && (
          <input
            value={text(answers, step.id)}
            onChange={(event) => setText(step.id, event.target.value)}
            placeholder={step.placeholder}
            className="placeholder:text-muted-foreground w-full border-b bg-transparent py-2 text-lg outline-none"
          />
        )}

        {(step.kind === 'single' || step.kind === 'multi') && (
          <div className="space-y-3">
            {step.kind === 'multi' && (
              <p className="text-muted-foreground text-sm">{step.hint}</p>
            )}
            <ul className="space-y-2">
              {step.options.map((option, optionIndex) => {
                const selected =
                  step.kind === 'single'
                    ? text(answers, step.id) === option.id
                    : list(answers, step.id).includes(option.id);

                return (
                  <li key={option.id}>
                    <button
                      type="button"
                      onClick={() => toggle(step.id, option.id, step.kind === 'single')}
                      className={cn(
                        'hover:bg-muted flex w-full max-w-md items-center gap-3 rounded-lg border px-3 py-2 text-left text-base',
                        selected && 'border-foreground bg-muted',
                      )}
                    >
                      <span className="bg-background flex size-6 shrink-0 items-center justify-center rounded-md border text-xs">
                        {String.fromCharCode(65 + optionIndex)}
                      </span>
                      {option.label}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      <div className="flex items-center gap-4">
        {index > 0 && (
          <Button
            type="button"
            variant="ghost"
            onClick={() => setIndex((current) => current - 1)}
          >
            {isPt ? 'Voltar' : 'Back'}
          </Button>
        )}
        <Button type="button" disabled={!ready} onClick={continueStep}>
          {last ? (isPt ? 'Enviar' : 'Send') : 'OK'}
        </Button>
      </div>
    </div>
  );
}
