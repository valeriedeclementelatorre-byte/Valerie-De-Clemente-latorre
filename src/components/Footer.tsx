import { CONTACT_EMAIL } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="bg-light-surface border-t border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-gutter-xl flex flex-col sm:flex-row items-center justify-between gap-gutter-md">
        <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
          <span
            className="inline-flex items-center gap-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-light-surface-container-lowest shadow-sm px-gutter-md py-gutter-xs -rotate-2 whitespace-nowrap"
            aria-hidden="true"
          >
            <span className="material-symbols-outlined material-symbols-filled text-light-primary text-title-md">
              favorite
            </span>
            <span className="font-label text-label-sm uppercase tracking-wider">
              Hecho con Amor
            </span>
          </span>
          <span
            className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-low text-light-primary border-2 border-light-outline-variant shadow-sm px-gutter-md py-gutter-xs rotate-2 whitespace-nowrap"
            aria-hidden="true"
          >
            <svg
              className="w-3.5 h-3.5 text-light-primary shrink-0"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
            </svg>
            <span className="font-label text-label-sm uppercase tracking-wider">
              Agenda 2026
            </span>
          </span>
        </div>

        <div className="flex items-center gap-gutter-sm">
          <svg
            className="w-4 h-4 text-light-primary shrink-0"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
          </svg>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="font-label text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    </footer>
  );
}
