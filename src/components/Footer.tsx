import {
  GOOGLE_MAPS_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  NAV_LINKS,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/siteData';

export function Footer() {
  const directWhatsApp = buildWhatsAppUrl(
    'Olá! Gostaria de falar com a Silva Segurança Maricá.'
  );

  return (
    <footer className="bg-navy-deep text-on-primary border-t border-primary-container/15 pb-24">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg pt-section-sm pb-gutter-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-primary-container/15">
          <div className="md:col-span-5 flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-sky-accent/15 text-sky-accent shrink-0"
                aria-hidden="true"
              >
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <circle cx="12" cy="11" r="3" />
                </svg>
              </span>
              <span className="font-headline text-title-lg text-on-primary">
                SILVA SEGURANÇA MARICÁ
              </span>
            </div>
            <p className="font-body text-body-md text-primary-container max-w-sm text-pretty">
              Soluções em câmeras de segurança, instalação, configuração e suporte técnico em Maricá e região.
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-on-primary mb-1">
              Navegação
            </h3>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-body text-body-md text-primary-container hover:text-sky-accent transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="md:col-span-4 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-on-primary mb-1">
              Contato
            </h3>
            <a
              href={directWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-md text-primary-container hover:text-sky-accent transition-colors tabular-nums"
            >
              WhatsApp: {WHATSAPP_DISPLAY}
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-md text-primary-container hover:text-sky-accent transition-colors"
            >
              Instagram: {INSTAGRAM_HANDLE}
            </a>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-body-md text-primary-container hover:text-sky-accent transition-colors"
            >
              Localização: Maricá — Rio de Janeiro
            </a>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-center sm:text-left">
          <p className="font-body text-body-sm text-outline">
            © 2026 Silva Segurança Maricá. Todos os direitos reservados.
          </p>
          <p className="font-body text-body-sm text-outline">
            Maricá — Rio de Janeiro
          </p>
        </div>
      </div>
    </footer>
  );
}
