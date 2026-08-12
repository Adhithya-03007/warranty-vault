'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import LandingHero from '@/components/LandingHero';
import LandingFeatures from '@/components/LandingFeatures';
import LandingDemoScanner from '@/components/LandingDemoScanner';
import LandingCalculator from '@/components/LandingCalculator';
import AIScannerModal from '@/components/AIScannerModal';
import { Warranty } from '@/lib/types';

export default function HomePage() {
  const router = useRouter();
  const [isScanModalOpen, setIsScanModalOpen] = useState(false);

  const handleScanSuccess = (newWarranty: Warranty) => {
    // Navigate to warranties page after successful scan
    router.push('/warranties');
  };

  return (
    <div className="space-y-0">
      <LandingHero onOpenScanModal={() => setIsScanModalOpen(true)} />
      <LandingFeatures />
      <LandingDemoScanner onOpenFullModal={() => setIsScanModalOpen(true)} />
      <LandingCalculator />

      <AIScannerModal
        isOpen={isScanModalOpen}
        onClose={() => setIsScanModalOpen(false)}
        onSuccess={handleScanSuccess}
      />
    </div>
  );
}
