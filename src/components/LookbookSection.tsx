import { LOOKBOOK_ITEMS, type LookbookItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface LookbookSectionProps {
  onSelectItem: (item: LookbookItem) => void;
}

export function LookbookSection({ onSelectItem }: LookbookSectionProps) {
  return (
    <section
      id="lookbook"
      className="bg-light-surface py-gutter-xl md:py-section border-b border-light-outline-variant"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              Ejemplos para tu Marca
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Ejemplos de{' '}
              <span className="italic text-light-primary">Contenido</span> para
              Marcas
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            Muestras de referencia que ilustran cómo producimos y adaptamos el
            contenido visual para cada marca cliente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
          {LOOKBOOK_ITEMS.map((item) => (
            <article
              key={item.id}
              className="h-full flex flex-col gap-gutter-md rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg transition-transform duration-150 hover:-translate-y-0.5"
            >
              <button
                type="button"
                onClick={() => onSelectItem(item)}
                aria-label={`Ampliar muestra: ${item.title}`}
                className="group relative overflow-hidden rounded-md bg-light-surface-container-low text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
              >
                <ResilientImage
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  fallbackTitle={item.title}
                  className="w-full h-64 object-cover object-center transition-transform duration-200 group-hover:scale-[1.03]"
                />
              </button>
              <header className="flex flex-col gap-gutter-xs">
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="text-left hover:text-light-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
                  >
                    {item.title}
                  </button>
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {item.description}
                </p>
              </header>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
