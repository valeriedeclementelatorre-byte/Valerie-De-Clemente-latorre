import { useEffect } from 'react';
import { SERVICE_PLANS, type LookbookItem, type ServicePlan } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface LightboxModalProps {
  item: LookbookItem | null;
  onClose: () => void;
  onBookPlan: (plan: ServicePlan) => void;
}

export function LightboxModal({
  item,
  onClose,
  onBookPlan,
}: LightboxModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  const matchedPlan =
    SERVICE_PLANS.find((plan) => plan.name === item.recommendedPlan) ||
    SERVICE_PLANS[1];

  return (
    <div
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-light-on-surface/60"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-title"
        className="w-full max-w-2xl rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-lg shadow-xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider">
              {item.category}
            </span>
            <h3
              id="lightbox-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              {item.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar vista ampliada"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary shrink-0"
          >
            <span
              className="material-symbols-outlined text-title-md"
              aria-hidden="true"
            >
              close
            </span>
          </button>
        </div>

        <div className="overflow-hidden rounded-lg bg-light-surface-container-low border border-light-outline-variant">
          <ResilientImage
            src={item.imageUrl}
            alt={item.imageAlt}
            fallbackTitle={item.title}
            className="w-full max-h-[50vh] object-contain mx-auto block"
          />
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <p className="font-body text-body-lg text-light-on-surface-variant">
            {item.description}
          </p>
          <p className="font-body text-body-md text-light-on-surface">
            <span className="font-semibold">Entregables incluidos:</span>{' '}
            {item.deliverables}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
          <span className="font-label text-label-sm text-light-on-surface-variant">
            Plan sugerido: {matchedPlan.name} ({matchedPlan.price}/mes)
          </span>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookPlan(matchedPlan);
            }}
            className="inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-sm font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary whitespace-nowrap"
          >
            <span>Solicitar {matchedPlan.name}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
