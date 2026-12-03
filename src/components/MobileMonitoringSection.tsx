import { REMOTE_FEATURES, SITE_IMAGES, buildWhatsAppUrl } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export function MobileMonitoringSection() {
  const mobileQuoteUrl = buildWhatsAppUrl(
    'Olá! Quero saber mais sobre a configuração das câmeras pelo celular.'
  );

  return (
    <section className="bg-surface-container-low py-section-sm md:py-section">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6 flex flex-col gap-gutter-md order-2 lg:order-1">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            Acesso Remoto
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Sua segurança mais perto de você.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Com a configuração adequada do sistema, você pode acompanhar as imagens das suas câmeras diretamente pelo celular. Tenha mais praticidade para visualizar seus ambientes e consultar as imagens de acordo com os recursos disponíveis no equipamento instalado.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md py-2">
            {REMOTE_FEATURES.map((feature) => (
              <li key={feature} className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined material-symbols-filled text-secondary shrink-0"
                  aria-hidden="true"
                >
                  check_circle
                </span>
                <span className="font-label text-label-md text-on-surface">
                  {feature}
                </span>
              </li>
            ))}
          </ul>

          <div className="pt-2">
            <a
              href={mobileQuoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-secondary text-on-secondary font-label text-label-lg hover:bg-navy-deep transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap"
            >
              <span>Quero saber mais</span>
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '20px' }}
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2">
          <div className="rounded-xl overflow-hidden border border-outline-variant aspect-[4/3] bg-surface-container shadow-sm">
            <ResilientImage
              src={SITE_IMAGES.celular}
              alt="Mão segurando smartphone com aplicativo exibindo múltiplas câmeras de segurança"
              fallbackIcon="smartphone"
              fallbackLabel="Acesso Remoto pelo Celular"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
