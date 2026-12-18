export function CoverSection() {
  return (
    <section
      id="cover"
      className="relative overflow-hidden bg-light-surface-container-low border-b border-light-outline-variant"
    >
      <div className="max-w-4xl mx-auto px-gutter-lg md:px-page-margin py-gutter-xl md:py-section">
        <div className="flex flex-col items-center text-center gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-center gap-gutter-sm">
            <div className="inline-flex items-center gap-gutter-sm rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-xs">
              <span
                role="status"
                aria-label="Agenda abierta"
                className="inline-block w-2.5 h-2.5 rounded-full bg-light-primary shrink-0"
              />
              <span className="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wider whitespace-nowrap">
                Agenda Abierta • 2026
              </span>
            </div>

            <span
              className="inline-flex items-center gap-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container border-2 border-light-surface-container-lowest shadow-sm px-gutter-md py-gutter-xs -rotate-2 whitespace-nowrap"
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
                Edición Especial
              </span>
            </span>

            <span
              className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary border-2 border-light-secondary-container shadow-sm px-gutter-md py-gutter-xs rotate-2 whitespace-nowrap"
              aria-hidden="true"
            >
              <svg
                className="w-3.5 h-3.5 text-light-primary shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
              <span className="font-label text-label-sm uppercase tracking-wider">
                Hecho para tu Marca
              </span>
            </span>
          </div>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance max-w-3xl">
            ¿Necesitas que alguien te ayude con{' '}
            <span className="italic font-semibold text-light-primary">
              tus redes sociales
            </span>
            ?
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">
            Fotografía curada, videos verticales dinámicos y narrativa visual
            femenina pensada para marcas de belleza, bienestar y estilo de vida
            que buscan una presencia limpia e inolvidable.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap shrink-0"
            >
              <span
                className="material-symbols-outlined text-title-md"
                aria-hidden="true"
              >
                auto_awesome
              </span>
              <span>Explorar Planes</span>
            </a>

            <a
              href="#lookbook"
              className="inline-flex items-center justify-center rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0"
            >
              <span>Ver Galería</span>
            </a>
          </div>

          <div className="w-full max-w-lg grid grid-cols-2 gap-gutter-lg pt-gutter-lg border-t border-light-outline-variant">
            <div className="flex flex-col items-center gap-gutter-xs">
              <span className="font-headline text-title-lg text-light-on-surface">
                Fotografía
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Escenas con estilo
              </span>
            </div>
            <div className="flex flex-col items-center gap-gutter-xs">
              <span className="font-headline text-title-lg text-light-on-surface">
                Videos
              </span>
              <span className="font-body text-body-md text-light-on-surface-variant">
                Formato vertical corto
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
