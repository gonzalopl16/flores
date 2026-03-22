'use client';

import { useState } from 'react';
import OwlClickable from '@/components/owl-clickable';
import LetterCard from '@/components/letter-card';

export default function Home() {
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  return (
    <main className="w-full min-h-screen bg-gradient-spring overflow-x-hidden">
      {/* Main interactive section */}
      <OwlClickable onClick={() => setIsLetterOpen(true)} />

      {/* Letter modal */}
      <LetterCard isOpen={isLetterOpen} onClose={() => setIsLetterOpen(false)} />
    </main>
  );
}
