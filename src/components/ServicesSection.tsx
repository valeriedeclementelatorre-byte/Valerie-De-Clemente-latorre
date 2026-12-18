import { useState } from 'react';
import {
  BRANDING_SHOWCASE,
  CAROUSEL_SLIDES,
  SERVICE_PLANS,
  type LookbookItem,
  type ServicePlan,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  onBookPlan: (plan: ServicePlan) => void;
  onInspectBranding: (item: LookbookItem) => void;
}

export function ServicesSection({
  onBookPlan,
  onInspectBranding,
}: ServicesSectionProps) {
  const [selectedPoll, setSelectedPoll] = useState<'A' | 'B' | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const pctA = selectedPoll === 'A' ? 68 : selectedPoll === 'B' ? 58 : 64;
  const pctB = selectedPoll === 'A' ? 32 : selectedPoll === 'B' ? 42 : 36;
  const currentSlide = CAROUSEL_SLIDES[slideIndex];

  const handlePrevSlide = () => {
    setSlideIndex((prev) =>
      prev > 0 ? prev - 1 : CAROUSEL_SLIDES.length - 1
    );
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) =>
      prev < CAROUSEL_SLIDES.length - 1 ? prev + 1 : 0
    );
  };

  return (
    <section
      id="services"
      className="bg-light-surface-container-low py-gutter-xl md:py-section"
    >
      <div className="max-w-6xl mx-auto px-gutter-lg md:px-page-margin flex flex-col gap-gutter-xl">
        <div className="flex flex-col items-center text-center gap-gutter-sm max-w-2xl mx-auto">
          <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
            Paquetes y Tarifas
          </span>
          <h2 className="font-headline text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
            Explorar{' '}
            <span className="italic text-light-primary">Planes</span> de
            Contenido
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Paquetes mensuales con clips de video, elementos interactivos y
            publicidad en Meta incluida para promocionar publicaciones.
          </p>
        </div>

        {/* Visual Showcase & Interactive Elements */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-lg items-stretch">
          <figure className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <button
              type="button"
              onClick={() =>
                onInspectBranding({
                  id: 'branding-showcase',
                  title: BRANDING_SHOWCASE.title,
                  description: BRANDING_SHOWCASE.subtitle,
                  imageUrl: BRANDING_SHOWCASE.imageUrl,
                  imageAlt: BRANDING_SHOWCASE.imageAlt,
                  category: 'Identidad & Cuidado de Marca',
                  deliverables:
                    'Dirección estética mensual, diseño editorial y narrativa visual coherente',
                  recommendedPlan: 'Plan Pro',
                })
              }
              aria-label={`Ampliar imagen: ${BRANDING_SHOWCASE.title}`}
              className="group overflow-hidden rounded-lg bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <ResilientImage
                src={BRANDING_SHOWCASE.imageUrl}
                alt={BRANDING_SHOWCASE.imageAlt}
                fallbackTitle={BRANDING_SHOWCASE.title}
                className="w-full h-auto object-contain block transition-transform duration-200 group-hover:scale-[1.02]"
              />
            </button>
            <figcaption className="flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col">
                <span className="font-headline text-title-lg text-light-on-surface">
                  {BRANDING_SHOWCASE.title}
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {BRANDING_SHOWCASE.subtitle}
                </span>
              </div>
              <span className="rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs font-label text-label-sm uppercase tracking-wider shrink-0 whitespace-nowrap">
                {BRANDING_SHOWCASE.badge}
              </span>
            </figcaption>
          </figure>

          <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
              <div className="flex items-center gap-gutter-sm">
                <span
                  className="material-symbols-outlined text-light-primary text-title-md"
                  aria-hidden="true"
                >
                  touch_app
                </span>
                <span className="font-headline text-title-lg text-light-on-surface">
                  Elementos Interactivos
                </span>
              </div>
              <span className="rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-primary px-gutter-md py-gutter-xs font-label text-label-sm whitespace-nowrap shrink-0">
                Encuestas y Carruseles
              </span>
            </div>

            <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
                  Prueba la Encuesta en Historia
                </span>
                <span
                  aria-live="polite"
                  className="font-label text-label-sm text-light-on-surface-variant"
                >
                  {selectedPoll ? '¡Voto registrado!' : 'Toca una opción'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setSelectedPoll('A')}
                  aria-pressed={selectedPoll === 'A'}
                  className={`flex flex-col items-start gap-gutter-xs rounded-DEFAULT bg-light-surface-container-lowest p-gutter-md text-left hover:border-light-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    selectedPoll === 'A'
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant'
                  }`}
                >
                  <span className="font-label text-label-lg text-light-on-surface">
                    Fotos de Producto
                  </span>
                  <span className="font-label text-label-sm text-light-primary tabular-nums">
                    {pctA}% de votos
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedPoll('B')}
                  aria-pressed={selectedPoll === 'B'}
                  className={`flex flex-col items-start gap-gutter-xs rounded-DEFAULT bg-light-surface-container-lowest p-gutter-md text-left hover:border-light-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    selectedPoll === 'B'
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant'
                  }`}
                >
                  <span className="font-label text-label-lg text-light-on-surface">
                    Clips Dinámicos
                  </span>
                  <span className="font-label text-label-sm text-light-primary tabular-nums">
                    {pctB}% de votos
                  </span>
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm rounded-lg bg-light-surface-container-low border border-light-outline-variant px-gutter-md py-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm min-w-0">
                  <span
                    className="material-symbols-outlined text-light-primary text-title-md shrink-0"
                    aria-hidden="true"
                  >
                    swipe
                  </span>
                  <span className="font-body text-body-md text-light-on-surface truncate">
                    Carrusel deslizable • Lámina {currentSlide.index} de{' '}
                    {CAROUSEL_SLIDES.length}
                  </span>
                </div>
                <div className="flex items-center gap-gutter-xs shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Lámina anterior"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      chevron_left
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Siguiente lámina"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                  >
                    <span
                      className="material-symbols-outlined text-title-md"
                      aria-hidden="true"
                    >
                      chevron_right
                    </span>
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs border-t border-light-outline-variant/60">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  <span className="font-semibold text-light-on-surface">
                    {currentSlide.title}:
                  </span>{' '}
                  {currentSlide.note}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Pricing Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-stretch gap-gutter-lg">
          {SERVICE_PLANS.map((plan) => {
            const cardClasses =
              plan.variant === 'pro'
                ? 'h-full flex flex-col justify-between gap-gutter-lg rounded-xl bg-light-surface-container-lowest border-2 border-light-primary ring-4 ring-light-secondary-container/40 p-gutter-xl'
                : plan.variant === 'advanced'
                  ? 'h-full flex flex-col justify-between gap-gutter-lg rounded-xl bg-light-surface-container-lowest border-2 border-light-secondary p-gutter-xl'
                  : 'h-full flex flex-col justify-between gap-gutter-lg rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl';

            const tierLabelColor =
              plan.variant === 'pro'
                ? 'text-light-primary'
                : plan.variant === 'advanced'
                  ? 'text-light-secondary'
                  : 'text-light-on-surface-variant';

            const ctaClasses =
              plan.variant === 'pro'
                ? 'w-full inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 whitespace-nowrap'
                : 'w-full inline-flex items-center justify-center rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant px-gutter-lg py-gutter-md font-label text-label-lg transition-colors duration-150 ease-out hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap';

            return (
              <article key={plan.id} className={cardClasses}>
                <div className="flex flex-col gap-gutter-lg">
                  <header className="flex flex-col gap-gutter-sm">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span
                        className={`font-label text-label-sm uppercase tracking-wider ${tierLabelColor}`}
                      >
                        {plan.tierLabel}
                      </span>
                      {plan.badgeText && (
                        <span
                          role="status"
                          className="inline-flex items-center justify-center rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs"
                        >
                          <span className="font-label text-label-sm uppercase tracking-wider whitespace-nowrap">
                            {plan.badgeText}
                          </span>
                        </span>
                      )}
                    </div>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-gutter-xs pt-gutter-xs">
                      <span className="font-display text-display-md-mobile md:text-display-md text-light-primary tabular-nums">
                        {plan.price}
                      </span>
                      <span className="font-body text-body-md text-light-on-surface-variant">
                        {plan.period}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {plan.description}
                    </p>
                  </header>

                  {plan.perk && (
                    <div className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-sm flex items-center gap-gutter-sm">
                      <span
                        className="material-symbols-outlined material-symbols-filled text-light-primary text-title-md shrink-0"
                        aria-hidden="true"
                      >
                        {plan.perk.icon}
                      </span>
                      <span className="font-label text-label-lg text-light-on-surface">
                        {plan.perk.text}
                      </span>
                    </div>
                  )}

                  <ul className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-gutter-sm">
                        <span
                          className={`material-symbols-outlined text-light-primary text-title-md shrink-0 ${
                            plan.filledChecks ? 'material-symbols-filled' : ''
                          }`}
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span className="font-body text-body-md text-light-on-surface">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer className="pt-gutter-md border-t border-light-outline-variant">
                  <button
                    type="button"
                    onClick={() => onBookPlan(plan)}
                    className={ctaClasses}
                  >
                    <span>{plan.ctaLabel}</span>
                  </button>
                </footer>
              </article>
            );
          })}
        </div>

        {/* Payment Terms Banner */}
        <div className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <div className="w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center shrink-0">
              <span
                className="material-symbols-outlined text-light-primary text-title-md"
                aria-hidden="true"
              >
                payments
              </span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-headline text-title-md text-light-on-surface">
                Condiciones de Pago Claras
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant">
                50% de anticipo al iniciar el proyecto y 50% restante al
                finalizar y aprobar la entrega.
              </p>
            </div>
          </div>
          <span className="rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-md py-gutter-xs font-label text-label-sm uppercase tracking-wider shrink-0 tabular-nums whitespace-nowrap">
            50% Anticipo • 50% Entrega
          </span>
        </div>
      </div>
    </section>
  );
}
