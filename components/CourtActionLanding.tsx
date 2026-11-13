'use client';

import React, {useState, useCallback} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {ScrollToPlugin} from 'gsap/ScrollToPlugin';
import HeaderNavbar from '@/components/HeaderNavbar';
import HeroSection from '@/components/HeroSection';
import ProgramsSection from '@/components/ProgramsSection';
import ScheduleFacilitiesSection from '@/components/ScheduleFacilitiesSection';
import CommunityFooterSection from '@/components/CommunityFooterSection';
import {
  INITIAL_COURT_SLOTS,
  CourtSlot,
  CourtSurfaceId,
  TennisProgram,
} from '@/lib/court-data';

export default function CourtActionLanding() {
  const [slots, setSlots] = useState<CourtSlot[]>(INITIAL_COURT_SLOTS);
  const [selectedSurfaceId, setSelectedSurfaceId] =
    useState<CourtSurfaceId>('hard');
  const [selectedSlot, setSelectedSlot] = useState<CourtSlot | null>(null);
  const [selectedProgram, setSelectedProgram] = useState<TennisProgram | null>(
    null
  );

  const smoothScrollTo = useCallback((sectionId: string) => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);
    if (sectionId === 'hero') {
      gsap.to(window, {
        duration: 1.0,
        scrollTo: {y: 0, autoKill: false},
        ease: 'power3.inOut',
      });
      return;
    }

    const targetEl = document.getElementById(sectionId);
    if (targetEl) {
      const targetY = Math.max(
        0,
        targetEl.getBoundingClientRect().top + window.scrollY
      );
      gsap.to(window, {
        duration: 1.1,
        scrollTo: {y: targetY, autoKill: false},
        ease: 'power3.inOut',
      });
    }
  }, []);

  const handleSelectProgram = useCallback(
    (program: TennisProgram) => {
      setSelectedProgram(program);
      smoothScrollTo('community');
    },
    [smoothScrollTo]
  );

  const handleSelectSurface = useCallback((surfaceId: CourtSurfaceId) => {
    setSelectedSurfaceId(surfaceId);
  }, []);

  const handleConfirmModalBooking = useCallback((slot: CourtSlot) => {
    setSelectedSlot(slot);
    setSlots((prev) =>
      prev.map((s) =>
        s.id === slot.id
          ? {...s, available: false, bookedByCurrentUser: true}
          : s
      )
    );
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#1E78D6] text-white overflow-x-hidden">
      <HeaderNavbar
        onNavigate={smoothScrollTo}
        onQuickBook={() => smoothScrollTo('schedule')}
      />

      <main className="flex-1">
        <HeroSection
          onBookCourtClick={() => smoothScrollTo('schedule')}
          onSkipToPrograms={() => smoothScrollTo('programs')}
        />

        <ProgramsSection
          selectedProgramId={selectedProgram?.id || null}
          onSelectProgram={handleSelectProgram}
        />

        <ScheduleFacilitiesSection
          slots={slots}
          selectedSurfaceId={selectedSurfaceId}
          selectedSlotId={selectedSlot?.id || null}
          onSelectSurface={handleSelectSurface}
          onConfirmModalBooking={handleConfirmModalBooking}
        />

        <CommunityFooterSection
          selectedProgram={selectedProgram}
          onNavigate={smoothScrollTo}
        />
      </main>
    </div>
  );
}
