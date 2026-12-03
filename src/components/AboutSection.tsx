import { SITE_IMAGES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="sobre" className="bg-surface py-section-sm md:py-section">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <div className="lg:col-span-6">
          <div className="rounded-xl overflow-hidden border border-outline-variant aspect-[4/3] bg-surface-container">
            <ResilientImage
              src={SITE_IMAGES.sobre}
              alt="Profissional da Silva Segurança Maricá realizando instalação cuidadosa em residência"
              fallbackIcon="verified_user"
              fallbackLabel="Silva Segurança Maricá"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-gutter-md">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            Conheça a Silva Segurança Maricá
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            Compromisso com a sua segurança.
          </h2>

          <div className="flex flex-col gap-gutter-md max-w-prose">
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              A Silva Segurança Maricá atua com soluções em câmeras de segurança, instalação, configuração e suporte técnico.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Nosso objetivo é oferecer um atendimento próximo e cuidadoso, ajudando cada cliente a encontrar a solução adequada para seu ambiente.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Trabalhamos com atenção aos detalhes, orientação clara e compromisso com a qualidade do serviço realizado.
            </p>
            <p className="font-body text-body-md text-on-surface font-medium text-pretty">
              Mais do que instalar equipamentos, queremos proporcionar a você mais tranquilidade e controle sobre aquilo que realmente importa.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
