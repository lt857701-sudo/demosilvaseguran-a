import { SITE_IMAGES, buildWhatsAppUrl } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export function FinalCtaSection() {
  const whatsappUrl = buildWhatsAppUrl(
    'Olá! Gostaria de solicitar um orçamento pelo WhatsApp.'
  );

  return (
    <section className="bg-surface pb-section-sm md:pb-section">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="relative rounded-xl overflow-hidden bg-navy-deep min-h-[380px] flex items-center">
          <ResilientImage
            src={SITE_IMAGES.residencia}
            alt="Fachada de residência contemporânea protegida com câmera de segurança instalada"
            fallbackIcon="shield"
            fallbackLabel="Proteção Residencial e Comercial"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-navy-deep/95 via-navy-deep/85 to-navy-deep/45"
            aria-hidden="true"
          />

          <div className="relative z-10 p-gutter-lg md:p-gutter-xl lg:p-14 max-w-2xl flex flex-col gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
              Não deixe a segurança para depois.
            </h2>
            <p className="font-body text-body-lg text-primary-container text-pretty">
              Está pensando em instalar câmeras ou precisa de ajuda com seu sistema atual? Fale com a Silva Segurança Maricá e encontre uma solução adequada para seu ambiente.
            </p>
            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-lg hover:opacity-95 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap"
              >
                <span>Orçamento pelo WhatsApp</span>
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
        </div>
      </div>
    </section>
  );
}
