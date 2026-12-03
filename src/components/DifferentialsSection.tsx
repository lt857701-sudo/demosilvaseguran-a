import { DIFFERENTIALS } from '../data/siteData';

export function DifferentialsSection() {
  return (
    <section className="bg-navy-deep text-on-primary py-section-sm md:py-section">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-xl">
        <div className="max-w-2xl flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-sky-accent uppercase tracking-wider">
            Nossos Diferenciais
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary text-balance">
            Por que escolher a Silva Segurança Maricá?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {DIFFERENTIALS.map((item) => (
            <div
              key={item.title}
              className={`rounded-xl border border-primary-container/20 bg-primary-container/5 p-gutter-lg flex flex-col gap-gutter-sm ${
                item.spanFullOnTablet ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-sky-accent/15 text-sky-accent">
                <span className="material-symbols-outlined" aria-hidden="true">
                  {item.icon}
                </span>
              </span>
              <h3 className="font-headline text-title-lg text-on-primary">
                {item.title}
              </h3>
              <p className="font-body text-body-md text-primary-container">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
