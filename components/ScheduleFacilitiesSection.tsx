'use client';

import React, {useState} from 'react';
import {
  Clock,
  Check,
  ArrowRight,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  COURT_SURFACES,
  CourtSlot,
  CourtSurfaceId,
  TimePeriod,
  filterCourtSlots,
  getAvailableSlotCount,
  validateBookingRequest,
} from '@/lib/court-data';

interface ScheduleFacilitiesSectionProps {
  slots: CourtSlot[];
  selectedSurfaceId: CourtSurfaceId;
  selectedSlotId: string | null;
  onSelectSurface: (surfaceId: CourtSurfaceId) => void;
  onConfirmModalBooking: (slot: CourtSlot, code: string) => void;
}

export default function ScheduleFacilitiesSection({
  slots,
  selectedSurfaceId,
  selectedSlotId,
  onSelectSurface,
  onConfirmModalBooking,
}: ScheduleFacilitiesSectionProps) {
  const [activePeriod, setActivePeriod] = useState<TimePeriod>('all');
  const [modalSlot, setModalSlot] = useState<CourtSlot | null>(null);
  const [playerName, setPlayerName] = useState('');
  const [playerEmail, setPlayerEmail] = useState('');
  const [modalError, setModalError] = useState<string | null>(null);
  const [confirmedPass, setConfirmedPass] = useState<{
    code: string;
    name: string;
    slot: CourtSlot;
  } | null>(null);

  const filteredSlots = filterCourtSlots(slots, selectedSurfaceId, activePeriod);
  const currentSurface =
    COURT_SURFACES.find((s) => s.id === selectedSurfaceId) || COURT_SURFACES[0];

  const periodTabs: {label: string; value: TimePeriod}[] = [
    {label: 'All Times', value: 'all'},
    {label: 'Morning', value: 'morning'},
    {label: 'Afternoon', value: 'afternoon'},
    {label: 'Evening Floodlit', value: 'evening'},
  ];

  const openOneClickModal = (slot: CourtSlot) => {
    setModalSlot(slot);
    setModalError(null);
    setConfirmedPass(null);
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalSlot) return;

    const res = validateBookingRequest({
      fullName: playerName,
      email: playerEmail,
      surfaceId: modalSlot.surfaceId,
      slotId: modalSlot.id,
    });

    if (!res.valid) {
      setModalError(res.error || 'Please check your reservation details.');
      return;
    }

    const code = res.confirmationCode || 'CA-PASS-2026';
    setConfirmedPass({
      code,
      name: playerName.trim(),
      slot: modalSlot,
    });
    onConfirmModalBooking(modalSlot, code);
  };

  return (
    <section
      id="schedule"
      data-testid="section-schedule"
      className="relative py-24 md:py-32 px-6 md:px-12 bg-gradient-to-b from-[#1E78D6] via-[#2386E2] to-[#3B9BF0] overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Top Row: Section Heading */}
        <div className="mb-14">
          <p className="text-sm font-semibold tracking-widest uppercase text-white/85 mb-3">
            02. Court Booking &amp; Live Availability
          </p>
          <h2 className="font-display-slanted text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-white -skew-x-8 tracking-wide text-balance">
            CHAMPIONSHIP COURTS &amp; SCHEDULE
          </h2>
        </div>

        {/* Interactive 3-Surface Selector: Championship Hard Court, Red Clay, Indoor Glass */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 items-stretch">
          {COURT_SURFACES.map((surface) => {
            const isSelected = surface.id === selectedSurfaceId;
            const openCount = getAvailableSlotCount(slots, surface.id);

            return (
              <div
                key={surface.id}
                data-testid={`surface-card-${surface.id}`}
                onClick={() => onSelectSurface(surface.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectSurface(surface.id);
                  }
                }}
                aria-pressed={isSelected}
                className={`rounded-2xl p-6 md:p-7 transition-all duration-200 cursor-pointer flex flex-col justify-between text-left ${
                  isSelected
                    ? 'bg-white text-[#0F2942] shadow-[0_24px_48px_rgba(15,41,66,0.28)] -translate-y-1 ring-2 ring-[#E86A33]'
                    : 'bg-white/16 backdrop-blur-md border border-white/30 text-white hover:bg-white/22'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-8 rounded border border-current/30 flex items-center justify-center relative overflow-hidden shrink-0"
                        style={{backgroundColor: surface.accentHex}}
                      >
                        <div className="w-9 h-5 border border-white/85 relative flex items-center justify-center">
                          <div className="h-full w-[1px] bg-white/85" />
                        </div>
                      </div>
                      <span
                        className={`font-mono text-xs font-bold tabular-nums ${
                          isSelected ? 'text-[#0F2942]/70' : 'text-white/85'
                        }`}
                      >
                        {surface.totalCourts} Courts
                      </span>
                    </div>

                    <span
                      className={`font-mono text-xs font-bold tabular-nums ${
                        isSelected ? 'text-[#E86A33]' : 'text-white'
                      }`}
                    >
                      {openCount} slots open
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold tracking-tight mb-1">
                    {surface.name}
                  </h3>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider mb-3.5 ${
                      isSelected ? 'text-[#E86A33]' : 'text-white/80'
                    }`}
                  >
                    {surface.subtitle}
                  </p>

                  <div
                    className={`text-xs font-medium mb-4 pb-3 border-b ${
                      isSelected
                        ? 'text-[#0F2942]/75 border-[#0F2942]/10'
                        : 'text-white/85 border-white/20'
                    }`}
                  >
                    <span>{surface.paceRating}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{surface.bounceProfile}</span>
                  </div>

                  <p
                    className={`text-sm leading-relaxed mb-5 ${
                      isSelected ? 'text-[#0F2942]/85' : 'text-white/90'
                    }`}
                  >
                    {surface.description}
                  </p>

                  <ul className="space-y-1.5 mb-6">
                    {surface.features.map((feat) => (
                      <li
                        key={feat}
                        className={`text-xs flex items-start gap-2 ${
                          isSelected ? 'text-[#0F2942]/80' : 'text-white/90'
                        }`}
                      >
                        <span aria-hidden="true" className="font-mono font-bold">
                          ·
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className={`pt-3 border-t flex items-center justify-between text-xs font-bold uppercase tracking-wider ${
                    isSelected
                      ? 'border-[#0F2942]/10 text-[#E86A33]'
                      : 'border-white/20 text-white'
                  }`}
                >
                  <span>
                    {isSelected
                      ? 'Showing Live Slots Below'
                      : `Select ${surface.name}`}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick-Reserve Live Timetable Panel */}
        <div className="bg-white/95 text-[#0F2942] rounded-2xl p-6 md:p-8 shadow-[0_24px_54px_rgba(15,41,66,0.22)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-200">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#E86A33] mb-1">
                One-Click Instant Reservation · {currentSurface.name}
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold text-[#0F2942] tracking-tight">
                Live Court Availability ({currentSurface.subtitle})
              </h3>
            </div>

            <div
              role="group"
              aria-label="Filter court times by period"
              className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-xl self-start"
            >
              {periodTabs.map((tab) => {
                const active = activePeriod === tab.value;
                return (
                  <button
                    key={tab.value}
                    type="button"
                    onClick={() => setActivePeriod(tab.value)}
                    className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#0F2942] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#0F2942]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredSlots.map((slot) => {
              const isSelected = selectedSlotId === slot.id;
              const isDisabled = !slot.available && !slot.bookedByCurrentUser;

              return (
                <div
                  key={slot.id}
                  data-testid={`court-slot-${slot.id}`}
                  className={`rounded-xl p-4 border transition-all flex flex-col justify-between ${
                    slot.bookedByCurrentUser
                      ? 'bg-emerald-50/90 border-emerald-500 text-[#0F2942]'
                      : isSelected
                      ? 'bg-[#0F2942] text-white border-[#0F2942] shadow-md'
                      : isDisabled
                      ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-70'
                      : 'bg-white border-slate-200 hover:border-[#1E78D6] text-[#0F2942]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-lg font-extrabold tabular-nums flex items-center gap-1.5">
                        <Clock className="w-4 h-4 shrink-0 text-[#E86A33]" />
                        {slot.timeLabel}
                      </span>
                      <span className="font-mono text-sm font-bold tabular-nums">
                        ${slot.priceUsd}
                      </span>
                    </div>

                    <div className="text-sm font-bold mb-1">{slot.courtName}</div>
                    <div
                      className={`text-xs font-mono tabular-nums mb-4 ${
                        isSelected ? 'text-white/80' : 'text-slate-500'
                      }`}
                    >
                      {slot.durationMinutes} min · {slot.lighting}
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={isDisabled}
                    onClick={() => openOneClickModal(slot)}
                    className={`w-full py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                      slot.bookedByCurrentUser
                        ? 'bg-emerald-600 text-white cursor-default'
                        : isDisabled
                        ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
                        : 'bg-[#0F2942] text-white hover:bg-[#E86A33] cursor-pointer'
                    }`}
                  >
                    {slot.bookedByCurrentUser ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Reserved by You</span>
                      </>
                    ) : isDisabled ? (
                      <span>Court Occupied</span>
                    ) : (
                      <span>Instant Reserve {slot.timeLabel}</span>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Instant One-Click Reservation Modal */}
      {modalSlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2942]/75 backdrop-blur-sm"
        >
          <div className="bg-white text-[#0F2942] rounded-2xl max-w-lg w-full p-6 md:p-8 shadow-2xl relative">
            <button
              type="button"
              aria-label="Close reservation modal"
              onClick={() => setModalSlot(null)}
              className="absolute top-5 right-5 p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#0F2942] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {confirmedPass ? (
              <div data-testid="modal-confirmation-state" className="space-y-4">
                <div className="flex items-center gap-3 text-emerald-600">
                  <CheckCircle2 className="w-8 h-8 shrink-0" />
                  <div>
                    <h3
                      id="reservation-modal-title"
                      className="text-xl font-extrabold text-[#0F2942]"
                    >
                      Court Pass Confirmed
                    </h3>
                    <p className="text-xs text-slate-500 font-mono">
                      PASS ID: {confirmedPass.code}
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm space-y-1.5">
                  <div>
                    <span className="text-slate-500">Player: </span>
                    <strong>{confirmedPass.name}</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Court &amp; Time: </span>
                    <strong>
                      {confirmedPass.slot.courtName} at{' '}
                      {confirmedPass.slot.timeLabel}
                    </strong>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setModalSlot(null)}
                  className="w-full py-3 bg-[#0F2942] text-white font-bold text-sm uppercase tracking-wider rounded-xl hover:bg-[#1E78D6] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleModalSubmit} noValidate className="space-y-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#E86A33]">
                    Instant Court Reservation
                  </span>
                  <h3
                    id="reservation-modal-title"
                    className="text-2xl font-extrabold text-[#0F2942] mt-0.5"
                  >
                    {modalSlot.courtName} · {modalSlot.timeLabel}
                  </h3>
                  <p className="text-xs text-slate-500 font-mono mt-1">
                    {modalSlot.durationMinutes} min · {modalSlot.lighting} · $
                    {modalSlot.priceUsd}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="modal-player-name"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Player Full Name
                  </label>
                  <input
                    id="modal-player-name"
                    type="text"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    placeholder="e.g., Coco Gauff"
                    className="w-full h-12 px-4 rounded-xl border border-slate-300 text-[#0F2942] font-semibold focus:outline-2 focus:outline-[#E86A33]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-player-email"
                    className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Email for Digital Gate PIN
                  </label>
                  <input
                    id="modal-player-email"
                    type="email"
                    value={playerEmail}
                    onChange={(e) => setPlayerEmail(e.target.value)}
                    placeholder="player@courtaction.club"
                    className="w-full h-12 px-4 rounded-xl border border-slate-300 text-[#0F2942] font-semibold focus:outline-2 focus:outline-[#E86A33]"
                  />
                </div>

                {modalError && (
                  <div
                    role="alert"
                    className="flex items-center gap-2 text-xs font-semibold text-white bg-[#E86A33] px-3.5 py-2.5 rounded-lg"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{modalError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#E86A33] hover:bg-[#d45a25] text-white font-extrabold text-sm uppercase tracking-wider rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  Confirm Instant Reservation
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
