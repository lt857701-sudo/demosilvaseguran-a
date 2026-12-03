import { TRUST_INDICATORS } from '../data/siteData';

export function TrustStrip() {
  return (
    <section
      aria-label="Indicadores de atendimento"
      className="bg-surface border-y border-outline-variant py-gutter-lg"
    >
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md md:gap-gutter-lg">
          {TRUST_INDICATORS.map((item) => (
            <div key={item.label} className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-secondary-container text-secondary shrink-0">
                <span className="material-symbols-outlined" aria-hidden="true">
                  {item.icon}
                </span>
              </span>
              <span className="font-label text-label-md text-on-surface">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
