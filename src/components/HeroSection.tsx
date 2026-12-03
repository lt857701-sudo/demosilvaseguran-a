import { useState, type FormEvent } from 'react';
import {
  SITE_IMAGES,
  buildWhatsAppUrl,
  formatBrazilPhone,
  isValidBrazilPhone,
  triggerWhatsAppNavigation,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

const HERO_SERVICES = [
  'Instalação de câmeras',
  'Configuração pelo celular',
  'Manutenção ou troca',
  'Suporte técnico',
] as const;

const HERO_CHIPS = [
  { icon: 'videocam', label: 'Instalação de câmeras', service: 'Instalação de câmeras' },
  { icon: 'smartphone', label: 'Configuração pelo celular', service: 'Configuração pelo celular' },
  { icon: 'support_agent', label: 'Suporte técnico', service: 'Suporte técnico' },
] as const;

export function HeroSection() {
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [servico, setServico] = useState<string>('Instalação de câmeras');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const heroPrimaryUrl = buildWhatsAppUrl(
    'Olá! Gostaria de solicitar um orçamento para câmeras de segurança.'
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanNome = nome.trim();
    const cleanPhone = whatsapp.trim();

    if (cleanNome.length < 2) {
      setError('Informe seu nome para continuar.');
      return;
    }
    if (!isValidBrazilPhone(cleanPhone)) {
      setError('Informe um WhatsApp válido com DDD (ex: (21) 99999-9999).');
      return;
    }

    setError(null);
    const lines = [
      'Olá, Silva Segurança Maricá! Gostaria de solicitar um orçamento:',
      `• Nome: ${cleanNome}`,
      `• WhatsApp: ${cleanPhone}`,
      `• Serviço: ${servico}`,
    ];
    const message = lines.join('\n');
    const url = triggerWhatsAppNavigation(message);
    setSubmittedText(message);
    setSubmittedUrl(url);
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="inicio"
      className="bg-surface pt-gutter-md pb-gutter-lg md:pt-gutter-lg md:pb-gutter-xl"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="relative rounded-xl overflow-hidden bg-surface-container min-h-[560px] md:min-h-[640px] flex items-end">
          <ResilientImage
            src={SITE_IMAGES.hero}
            alt="Técnico da Silva Segurança Maricá instalando câmera de segurança em residência moderna"
            fallbackIcon="videocam"
            fallbackLabel="Silva Segurança Maricá"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          {/* Degradê concentrado apenas atrás dos textos à esquerda para manter a imagem visível */}
          <div
            className="lg:hidden absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-navy-deep/90 via-navy-deep/55 to-transparent pointer-events-none"
            aria-hidden="true"
          />
          <div
            className="hidden lg:block absolute inset-0 bg-[radial-gradient(62%_56%_at_18%_92%,rgba(7,26,51,0.9)_0%,rgba(7,26,51,0.58)_48%,rgba(7,26,51,0)_78%)] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 w-full p-gutter-lg md:p-gutter-xl lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-end">
            {/* Conteúdo Principal (Inferior Esquerdo) */}
            <div className="lg:col-span-7 flex flex-col gap-gutter-md pt-44 lg:pt-0">
              <span className="inline-flex self-start px-3 py-1 rounded-full bg-navy-deep/90 font-label text-label-sm text-sky-accent uppercase tracking-wider">
                Segurança Eletrônica em Maricá
              </span>

              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-on-primary text-balance">
                Sua segurança em boas mãos.
              </h1>

              <p className="font-body text-body-md text-on-primary max-w-xl text-pretty">
                Instalação e configuração de câmeras de segurança para sua casa ou empresa. Mais controle sobre seus ambientes e tranquilidade para o seu dia a dia.
              </p>

              {/* Botões CTA */}
              <div className="flex flex-wrap items-center gap-gutter-md pt-2">
                <a
                  href={heroPrimaryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-95 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap"
                >
                  <span>Solicitar um orçamento</span>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: '20px' }}
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                </a>

                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-surface text-on-surface font-label text-label-lg hover:bg-surface-container transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap"
                >
                  <span>Conheça nossos serviços</span>
                </a>
              </div>
            </div>

            {/* Coluna Direita: Seleção rápida + Card de Solicitação Rápida */}
            <div className="hidden lg:flex lg:col-span-5 flex-col items-end gap-gutter-md">
              {/* Atalhos interativos de serviço */}
              <div className="flex flex-wrap justify-end gap-gutter-sm max-w-sm">
                {HERO_CHIPS.map((chip) => {
                  const selected = servico === chip.service && !submittedUrl;
                  return (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => {
                        setServico(chip.service);
                        setSubmittedUrl(null);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-label text-label-sm shadow-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent ${
                        selected
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-surface/95 text-on-surface hover:bg-surface-container'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined ${
                          selected ? 'text-sky-accent' : 'text-secondary'
                        }`}
                        style={{ fontSize: '16px' }}
                        aria-hidden="true"
                      >
                        {chip.icon}
                      </span>
                      <span>{chip.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Card de Solicitação Rápida */}
              <div className="bg-surface/95 rounded-xl p-gutter-lg border border-outline-variant shadow-lg max-w-sm w-full flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h2 className="font-headline text-title-lg text-on-surface">
                    Solicite um Orçamento
                  </h2>
                  <span
                    className="inline-flex items-center gap-1 text-secondary font-label text-label-sm tabular-nums"
                    aria-label="Nota 5,0 de 5 no Google"
                  >
                    <span
                      className="material-symbols-outlined material-symbols-filled"
                      style={{ fontSize: '16px' }}
                      aria-hidden="true"
                    >
                      star
                    </span>
                    5,0
                  </span>
                </div>

                {submittedUrl ? (
                  <div className="flex flex-col gap-gutter-sm" role="status">
                    <div className="rounded-lg bg-secondary-container p-3 flex items-start gap-2.5 text-on-secondary-container">
                      <span
                        className="material-symbols-outlined material-symbols-filled text-secondary shrink-0"
                        style={{ fontSize: '20px' }}
                        aria-hidden="true"
                      >
                        check_circle
                      </span>
                      <div className="text-body-sm">
                        <p className="font-semibold">Mensagem pronta para envio!</p>
                        <p className="text-on-surface-variant mt-0.5">
                          Clique abaixo para iniciar a conversa no WhatsApp.
                        </p>
                      </div>
                    </div>

                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-md hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap"
                    >
                      <span>Abrir WhatsApp agora</span>
                      <span
                        className="material-symbols-outlined"
                        style={{ fontSize: '18px' }}
                        aria-hidden="true"
                      >
                        open_in_new
                      </span>
                    </a>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="font-label text-label-sm text-secondary hover:text-navy-deep transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copied ? 'Mensagem copiada!' : 'Copiar mensagem'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmittedUrl(null)}
                        className="font-label text-label-sm text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Editar dados
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-sm" noValidate>
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        Nome
                      </span>
                      <input
                        id="hero-nome"
                        type="text"
                        required
                        value={nome}
                        onChange={(e) => {
                          setNome(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="Seu nome"
                        className="w-full rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-tech-blue focus:ring-2 focus:ring-sky-accent focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        WhatsApp
                      </span>
                      <input
                        id="hero-whatsapp"
                        type="tel"
                        inputMode="numeric"
                        required
                        value={whatsapp}
                        onChange={(e) => {
                          setWhatsapp(formatBrazilPhone(e.target.value));
                          if (error) setError(null);
                        }}
                        placeholder="(21) 99999-9999"
                        className="w-full rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-tech-blue focus:ring-2 focus:ring-sky-accent focus:outline-none tabular-nums"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-on-surface-variant">
                        O que precisa
                      </span>
                      <select
                        id="hero-servico"
                        value={servico}
                        onChange={(e) => setServico(e.target.value)}
                        className="w-full rounded-md border border-outline-variant bg-surface px-3 py-2 font-body text-body-sm text-on-surface focus:border-tech-blue focus:ring-2 focus:ring-sky-accent focus:outline-none"
                      >
                        {HERO_SERVICES.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </label>

                    {error && (
                      <p role="alert" className="font-body text-body-sm text-red-700">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="mt-1 w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-full bg-primary text-on-primary font-label text-label-md hover:bg-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent cursor-pointer whitespace-nowrap"
                    >
                      <span>Enviar pelo WhatsApp</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
