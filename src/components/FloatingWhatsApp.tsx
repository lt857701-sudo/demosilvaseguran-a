import { buildWhatsAppUrl } from '../data/siteData';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    'Olá! Vim pelo site e gostaria de um atendimento.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp com a Silva Segurança Maricá"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 inline-flex items-center gap-gutter-sm px-3.5 py-3 sm:px-gutter-md sm:py-3.5 rounded-full bg-whatsapp text-on-whatsapp shadow-lg hover:scale-105 transition-transform duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-accent whitespace-nowrap"
    >
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.25-1.672-1.25-3.188s.797-2.266 1.078-2.578c.281-.312.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.531.25.609.859 2.109.938 2.266.078.156.125.344.016.547-.109.203-.156.328-.313.5-.156.172-.328.391-.469.516-.156.156-.328.328-.141.641.188.313.844 1.391 1.813 2.25 1.25 1.109 2.297 1.453 2.609 1.609.313.156.5.125.688-.078.188-.203.797-.938 1.016-1.25.219-.313.422-.266.719-.156.297.109 1.891.891 2.219 1.047.328.156.547.234.625.375.078.141.078.813-.172 1.516z" />
      </svg>
      <span className="hidden sm:inline font-label text-label-md">WhatsApp</span>
    </a>
  );
}
