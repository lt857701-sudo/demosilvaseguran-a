import { GOOGLE_MAPS_URL, GOOGLE_RATING, GOOGLE_REVIEWS_COUNT } from '../data/siteData';

export function ReviewsSection() {
  return (
    <section id="avaliacoes" className="bg-surface py-section-sm md:py-section">
      <div className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg text-center flex flex-col items-center gap-gutter-xl">
        <div className="flex flex-col items-center gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md text-secondary uppercase tracking-wider">
            Reputação no Google
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance">
            A confiança dos clientes é nosso maior reconhecimento.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">
            A satisfação de quem conhece nosso trabalho é o que nos motiva a continuar.
          </p>
        </div>

        <article className="w-full max-w-xl bg-surface-container-low rounded-xl border border-outline-variant p-gutter-xl flex flex-col items-center gap-gutter-md">
          <div className="flex items-center gap-1.5 text-tech-blue" aria-label="Avaliação 5 de 5 estrelas">
            {[0, 1, 2, 3, 4].map((index) => (
              <span
                key={index}
                className="material-symbols-outlined material-symbols-filled"
                style={{ fontSize: '32px' }}
                aria-hidden="true"
              >
                star
              </span>
            ))}
          </div>

          <div className="flex flex-col items-center gap-1">
            <p className="font-headline text-headline-md text-on-surface tabular-nums">
              {GOOGLE_RATING} ESTRELAS NO GOOGLE
            </p>
            <p className="font-label text-label-lg text-secondary tabular-nums">
              {GOOGLE_REVIEWS_COUNT} AVALIAÇÕES
            </p>
          </div>

          <footer className="pt-2">
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-primary text-on-primary font-label text-label-lg hover:bg-secondary transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-sky-accent" aria-hidden="true">
                open_in_new
              </span>
              <span>Ver avaliações no Google</span>
            </a>
          </footer>
        </article>
      </div>
    </section>
  );
}
