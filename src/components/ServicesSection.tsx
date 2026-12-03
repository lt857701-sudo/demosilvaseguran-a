import { SERVICES, buildWhatsAppUrl, type ServiceItem } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onSelectService?: (serviceOption: ServiceItem['contactOption']) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleCardAction = (service: ServiceItem) => {
    onSelectService?.(service.contactOption);
    const contactEl = document.getElementById('contato');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="servicos" className="bg-surface-container-low py-section-sm md:py-section">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            Nossos Serviços
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Tecnologia e proteção para o que é importante.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            Soluções em segurança eletrônica pensadas para as necessidades de cada ambiente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group bg-surface rounded-xl border border-outline-variant overflow-hidden shadow-sm hover:shadow-md transition-transform duration-card-hover ease-card-hover hover:-translate-y-0.5 flex flex-col h-full"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-surface-container">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackIcon={service.icon}
                  fallbackLabel={service.title}
                  className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-md flex-1">
                <div className="flex flex-col gap-gutter-sm">
                  <header className="flex items-center gap-gutter-sm">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-secondary-container text-secondary shrink-0">
                      <span className="material-symbols-outlined" aria-hidden="true">
                        {service.icon}
                      </span>
                    </span>
                    <h3 className="font-headline text-title-lg text-on-surface">
                      {service.title}
                    </h3>
                  </header>
                  <p className="font-body text-body-md text-on-surface-variant text-pretty">
                    {service.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={buildWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-whatsapp text-on-whatsapp font-label text-label-md hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap shrink-0"
                  >
                    <span>Orçamento no WhatsApp</span>
                    <span
                      className="material-symbols-outlined"
                      style={{ fontSize: '18px' }}
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCardAction(service)}
                    className="inline-flex items-center gap-1 font-label text-label-md text-secondary hover:text-navy-deep transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent rounded-sm cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Preencher formulário</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
