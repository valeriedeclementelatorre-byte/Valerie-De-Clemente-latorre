import { useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { CoverSection } from './components/CoverSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LightboxModal } from './components/LightboxModal';
import { LookbookSection } from './components/LookbookSection';
import { ServicesSection } from './components/ServicesSection';
import type { LookbookItem, ServicePlan } from './data/portfolioData';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<ServicePlan | null>(null);
  const [lightboxItem, setLightboxItem] = useState<LookbookItem | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Header />

      <main className="flex-1">
        <CoverSection />
        <LookbookSection onSelectItem={setLightboxItem} />
        <ServicesSection
          onBookPlan={setSelectedPlan}
          onInspectBranding={setLightboxItem}
        />
      </main>

      <Footer />

      <BookingModal
        plan={selectedPlan}
        onClose={() => setSelectedPlan(null)}
      />

      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onBookPlan={setSelectedPlan}
      />
    </div>
  );
}
