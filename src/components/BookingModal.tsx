import { useEffect, useState, type FormEvent } from 'react';
import type { ServicePlan } from '../data/portfolioData';

interface BookingModalProps {
  plan: ServicePlan | null;
  onClose: () => void;
}

interface StoredBooking {
  id: string;
  planName: string;
  price: string;
  brandName: string;
  email: string;
  createdAt: string;
}

const STORAGE_KEY = 'portafolio_booking_requests';

export function BookingModal({ plan, onClose }: BookingModalProps) {
  const [brandName, setBrandName] = useState('');
  const [brandEmail, setBrandEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setBrandName('');
    setBrandEmail('');
  }, [plan]);

  useEffect(() => {
    if (!plan) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [plan, onClose]);

  if (!plan) return null;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const record: StoredBooking = {
      id: `${Date.now()}`,
      planName: plan.name,
      price: plan.price,
      brandName: brandName.trim(),
      email: brandEmail.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const existing: StoredBooking[] = raw ? JSON.parse(raw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing]));
    } catch {
      // Ignore storage errors in restricted environments
    }

    setSubmitted(true);
  };

  return (
    <div
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-light-on-surface/50"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="w-full max-w-md rounded-xl bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl flex flex-col gap-gutter-lg shadow-lg"
      >
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-primary uppercase tracking-wider tabular-nums">
              {plan.name} • {plan.price}
            </span>
            <h3
              id="modal-title"
              className="font-headline text-headline-md text-light-on-surface"
            >
              Reserva tu Sesión
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana de reserva"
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

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="brand-name"
                className="font-label text-label-lg text-light-on-surface"
              >
                Nombre de tu Marca o Creadora
              </label>
              <input
                id="brand-name"
                type="text"
                required
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Ej. Estudio Magnolia"
                className="rounded-DEFAULT border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/30"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label
                htmlFor="brand-email"
                className="font-label text-label-lg text-light-on-surface"
              >
                Correo Electrónico
              </label>
              <input
                id="brand-email"
                type="email"
                required
                value={brandEmail}
                onChange={(e) => setBrandEmail(e.target.value)}
                placeholder="estudio@tumarca.com"
                className="rounded-DEFAULT border border-light-outline-variant bg-light-surface px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/30"
              />
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center rounded-full bg-light-primary text-light-on-primary px-gutter-lg py-gutter-md font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2"
            >
              <span>
                Solicitar {plan.name} ({plan.price})
              </span>
            </button>
          </form>
        ) : (
          <div className="flex flex-col gap-gutter-md">
            <div
              role="status"
              className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex items-center gap-gutter-sm"
            >
              <span
                className="material-symbols-outlined material-symbols-filled text-light-primary text-title-md shrink-0"
                aria-hidden="true"
              >
                check_circle
              </span>
              <span className="font-body text-body-md text-light-on-surface">
                ¡Solicitud recibida para{' '}
                <strong className="font-semibold">{brandName}</strong>! Te
                enviaremos tu propuesta y guía creativa en menos de 24 horas.
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full inline-flex items-center justify-center rounded-full bg-light-surface-container-low text-light-primary border border-light-outline-variant px-gutter-lg py-gutter-md font-label text-label-lg hover:bg-light-surface-container transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
            >
              <span>Cerrar</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
