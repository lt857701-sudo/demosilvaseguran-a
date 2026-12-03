import { useEffect, useState, type FormEvent } from 'react';
import {
  GOOGLE_MAPS_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  SITE_IMAGES,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  formatBrazilPhone,
  isValidBrazilPhone,
  triggerWhatsAppNavigation,
  type ServiceItem,
} from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ContactSectionProps {
  preselectedService: ServiceItem['contactOption'];
}

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [ambiente, setAmbiente] = useState<'Residencial' | 'Comercial'>('Residencial');
  const [servico, setServico] = useState<ServiceItem['contactOption']>(preselectedService);
  const [mensagem, setMensagem] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedData, setSubmittedData] = useState<{
    url: string;
    messageText: string;
    nome: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setServico(preselectedService);
    setSubmittedData(null);
  }, [preselectedService]);

  const directWhatsAppUrl = buildWhatsAppUrl(
    'Olá, Silva Segurança Maricá! Gostaria de solicitar um orçamento.'
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanNome = nome.trim();
    const cleanPhone = whatsapp.trim();
    const cleanMsg = mensagem.trim();

    if (cleanNome.length < 2) {
      setError('Por favor, informe seu nome completo.');
      return;
    }

    if (!isValidBrazilPhone(cleanPhone)) {
      setError('Por favor, informe um número de WhatsApp válido com DDD.');
      return;
    }

    setError(null);
    const lines = [
      'Olá, Silva Segurança Maricá! Gostaria de solicitar um orçamento:',
      `• Nome: ${cleanNome}`,
      `• WhatsApp: ${cleanPhone}`,
      `• Tipo de ambiente: ${ambiente}`,
      `• O que precisa: ${servico}`,
    ];

    if (cleanMsg) {
      lines.push(`• Mensagem: ${cleanMsg}`);
    }

    const messageText = lines.join('\n');
    const url = triggerWhatsAppNavigation(messageText);
    setSubmittedData({
      url,
      messageText,
      nome: cleanNome,
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!submittedData) return;
    try {
      await navigator.clipboard.writeText(submittedData.messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contato" className="bg-surface-container-low py-section-sm md:py-section">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        {/* Informações de contato e imagem */}
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-md text-secondary uppercase tracking-wider">
              Fale Conosco
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
              Solicite seu orçamento
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Preencha os dados ao lado e envie sua solicitação diretamente para o nosso WhatsApp.
            </p>
          </div>

          <div className="rounded-xl overflow-hidden border border-outline-variant aspect-video bg-surface-container">
            <ResilientImage
              src={SITE_IMAGES.contatoBanner}
              alt="Arquitetura residencial moderna com câmera de segurança em destaque"
              fallbackIcon="home"
              fallbackLabel="Atendimento em Maricá — RJ"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-col gap-gutter-md bg-surface rounded-xl p-gutter-lg border border-outline-variant">
            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-gutter-md text-on-surface hover:text-secondary transition-colors"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-secondary-container text-secondary shrink-0">
                <span className="material-symbols-outlined" aria-hidden="true">
                  call
                </span>
              </span>
              <span className="flex flex-col">
                <span className="font-label text-label-sm text-on-surface-variant">
                  WhatsApp
                </span>
                <span className="font-label text-label-lg tabular-nums">
                  {WHATSAPP_DISPLAY}
                </span>
              </span>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-gutter-md text-on-surface hover:text-secondary transition-colors"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-secondary-container text-secondary shrink-0">
                <span className="material-symbols-outlined" aria-hidden="true">
                  photo_camera
                </span>
              </span>
              <span className="flex flex-col">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Instagram
                </span>
                <span className="font-label text-label-lg">
                  {INSTAGRAM_HANDLE}
                </span>
              </span>
            </a>

            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-gutter-md text-on-surface hover:text-secondary transition-colors"
            >
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-secondary-container text-secondary shrink-0">
                <span className="material-symbols-outlined" aria-hidden="true">
                  location_on
                </span>
              </span>
              <span className="flex flex-col">
                <span className="font-label text-label-sm text-on-surface-variant">
                  Localização
                </span>
                <span className="font-label text-label-lg">
                  Maricá — Rio de Janeiro
                </span>
              </span>
            </a>
          </div>
        </div>

        {/* Formulário funcional via WhatsApp */}
        <div className="lg:col-span-7 bg-surface rounded-xl p-gutter-lg md:p-gutter-xl border border-outline-variant shadow-sm">
          {submittedData ? (
            <div className="flex flex-col gap-gutter-md" role="status">
              <div className="flex items-start gap-gutter-md rounded-lg bg-secondary-container p-gutter-lg">
                <span
                  className="material-symbols-outlined material-symbols-filled text-secondary shrink-0"
                  style={{ fontSize: '28px' }}
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-headline text-title-lg text-on-secondary-container">
                    Solicitação pronta para envio, {submittedData.nome}!
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Confira os dados abaixo e clique no botão para abrir a conversa diretamente no nosso WhatsApp.
                  </p>
                </div>
              </div>

              <pre className="rounded-md border border-outline-variant bg-surface-container-low p-gutter-md font-body text-body-sm text-on-surface whitespace-pre-wrap">
                {submittedData.messageText}
              </pre>

              <div className="flex flex-col sm:flex-row gap-gutter-md pt-2">
                <a
                  href={submittedData.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap"
                >
                  <span>Enviar no WhatsApp</span>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: '20px' }}
                    aria-hidden="true"
                  >
                    open_in_new
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full border border-outline-variant bg-surface text-on-surface font-label text-label-md hover:bg-surface-container transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: '18px' }}
                    aria-hidden="true"
                  >
                    content_copy
                  </span>
                  <span>{copied ? 'Copiado!' : 'Copiar texto'}</span>
                </button>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="font-label text-label-md text-secondary hover:text-navy-deep transition-colors cursor-pointer"
                >
                  Alterar informações do formulário
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-on-surface">Nome</span>
                  <input
                    id="form-nome"
                    name="nome"
                    type="text"
                    required
                    value={nome}
                    onChange={(e) => {
                      setNome(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Seu nome completo"
                    className="w-full rounded-md border border-outline-variant bg-surface px-gutter-md py-3 font-body text-body-md text-on-surface placeholder:text-outline focus:border-tech-blue focus:ring-2 focus:ring-sky-accent focus:outline-none transition-colors duration-state-change"
                  />
                </label>

                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-on-surface">WhatsApp</span>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined absolute left-3 text-outline pointer-events-none"
                      aria-hidden="true"
                    >
                      call
                    </span>
                    <input
                      id="form-whatsapp"
                      name="whatsapp"
                      type="tel"
                      inputMode="numeric"
                      required
                      value={whatsapp}
                      onChange={(e) => {
                        setWhatsapp(formatBrazilPhone(e.target.value));
                        if (error) setError(null);
                      }}
                      placeholder="(21) 99999-9999"
                      className="w-full rounded-md border border-outline-variant bg-surface pl-10 pr-gutter-md py-3 font-body text-body-md text-on-surface placeholder:text-outline focus:border-tech-blue focus:ring-2 focus:ring-sky-accent focus:outline-none transition-colors duration-state-change tabular-nums"
                    />
                  </div>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-on-surface">
                    Tipo de ambiente
                  </span>
                  <select
                    id="form-ambiente"
                    name="ambiente"
                    value={ambiente}
                    onChange={(e) =>
                      setAmbiente(e.target.value as 'Residencial' | 'Comercial')
                    }
                    className="w-full rounded-md border border-outline-variant bg-surface px-gutter-md py-3 font-body text-body-md text-on-surface focus:border-tech-blue focus:ring-2 focus:ring-sky-accent focus:outline-none transition-colors duration-state-change"
                  >
                    <option value="Residencial">Residencial</option>
                    <option value="Comercial">Comercial</option>
                  </select>
                </label>

                <label className="flex flex-col gap-gutter-xs w-full">
                  <span className="font-label text-label-md text-on-surface">
                    O que precisa
                  </span>
                  <select
                    id="form-servico"
                    name="servico"
                    value={servico}
                    onChange={(e) =>
                      setServico(e.target.value as ServiceItem['contactOption'])
                    }
                    className="w-full rounded-md border border-outline-variant bg-surface px-gutter-md py-3 font-body text-body-md text-on-surface focus:border-tech-blue focus:ring-2 focus:ring-sky-accent focus:outline-none transition-colors duration-state-change"
                  >
                    <option value="Instalação">Instalação</option>
                    <option value="Configuração">Configuração</option>
                    <option value="Manutenção">Manutenção</option>
                    <option value="Outro">Outro</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-gutter-xs w-full">
                <span className="font-label text-label-md text-on-surface">Mensagem</span>
                <textarea
                  id="form-mensagem"
                  name="mensagem"
                  rows={4}
                  value={mensagem}
                  onChange={(e) => setMensagem(e.target.value)}
                  placeholder="Descreva brevemente o que você precisa para seu ambiente..."
                  className="w-full rounded-md border border-outline-variant bg-surface px-gutter-md py-3 font-body text-body-md text-on-surface placeholder:text-outline focus:border-tech-blue focus:ring-2 focus:ring-sky-accent focus:outline-none transition-colors duration-state-change"
                />
              </label>

              {error && (
                <p role="alert" className="font-body text-body-sm text-red-700">
                  {error}
                </p>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-95 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent cursor-pointer whitespace-nowrap"
                >
                  <span>Enviar solicitação</span>
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: '20px' }}
                    aria-hidden="true"
                  >
                    send
                  </span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
