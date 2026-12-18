export function Header() {
  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
        <a
          href="#cover"
          aria-label="Inicio"
          className="flex items-center gap-gutter-sm group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
        >
          <span
            className="material-symbols-outlined material-symbols-filled text-light-primary text-title-lg transition-transform duration-150 group-hover:scale-105"
            aria-hidden="true"
          >
            favorite
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-gutter-xl"
        >
          <a
            href="#cover"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Portada
          </a>
          <a
            href="#lookbook"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Galería
          </a>
          <a
            href="#services"
            className="font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Planes
          </a>
        </nav>

        <a
          href="#services"
          className="inline-flex items-center justify-center rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant px-gutter-lg py-gutter-sm font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap shrink-0"
        >
          <span>Ver Planes</span>
        </a>
      </div>
    </header>
  );
}
