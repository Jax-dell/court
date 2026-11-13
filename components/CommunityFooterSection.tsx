'use client';

import React, {useState} from 'react';
import {
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
} from 'lucide-react';
import {TennisProgram, validateClubEmail} from '@/lib/court-data';

interface CommunityFooterSectionProps {
  selectedProgram: TennisProgram | null;
  onNavigate: (sectionId: string) => void;
}

export default function CommunityFooterSection({
  selectedProgram,
  onNavigate,
}: CommunityFooterSectionProps) {
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [joinedEmail, setJoinedEmail] = useState<string | null>(null);

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const check = validateClubEmail(email);
    if (!check.valid) {
      setErrorMsg(check.error || 'Please enter a valid email address.');
      return;
    }

    setJoinedEmail(email.trim());
    setEmail('');
  };

  return (
    <div
      id="community"
      data-testid="section-community"
      className="bg-gradient-to-b from-[#3B9BF0] via-[#1E78D6] to-[#0F2942] text-white"
    >
      {/* Verified Athlete Community & Proof */}
      <section className="py-20 px-6 md:px-12 border-t border-white/20">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-widest uppercase text-white/85 mb-3">
              03. Club Community &amp; Telemetry Outcomes
            </p>
            <h2 className="font-display-slanted text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[0.95] text-white -skew-x-8 tracking-wide text-balance mb-4">
              BUILT FOR COMPETITORS WHO LIVE ON THE BASELINE
            </h2>
            <p className="text-white/90 text-base leading-relaxed">
              From USTA league captains to junior tournament finalists, our members
              train with automated Hawk-Eye ball tracking and 10 championship courts
              across three Grand Slam surfaces.
            </p>

            <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t border-white/20">
              <div>
                <div className="font-mono text-2xl md:text-3xl font-extrabold tabular-nums text-white">
                  +18.4%
                </div>
                <div className="text-xs text-white/80 mt-1">
                  Avg. 1st-Serve Speed Gain in 8 Weeks
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl md:text-3xl font-extrabold tabular-nums text-white">
                  10 Courts
                </div>
                <div className="text-xs text-white/80 mt-1">
                  Hard, Red Clay &amp; Indoor Glass
                </div>
              </div>
              <div>
                <div className="font-mono text-2xl md:text-3xl font-extrabold tabular-nums text-white">
                  240 fps
                </div>
                <div className="text-xs text-white/80 mt-1">
                  Optical Telemetry on Every Court
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            <blockquote className="rounded-2xl p-6 bg-white/16 backdrop-blur-md border border-white/30 flex flex-col justify-between">
              <p className="text-sm md:text-[15px] text-white/95 leading-relaxed mb-6">
                &ldquo;Before joining Court Action, my second serve broke down under
                tiebreak pressure. Eight weeks in Pro Matchplay &amp; Telemetry raised
                my kick-serve RPM by 420 rpm and moved my rating from USTA 4.0 to
                4.5.&rdquo;
              </p>
              <footer className="text-xs text-white/85 pt-4 border-t border-white/20">
                <strong className="block text-sm font-bold text-white">
                  Devon K. Morales
                </strong>
                <span>USTA 4.5 Singles Finalist · Miami Metro League</span>
              </footer>
            </blockquote>

            <blockquote className="rounded-2xl p-6 bg-white/16 backdrop-blur-md border border-white/30 flex flex-col justify-between">
              <p className="text-sm md:text-[15px] text-white/95 leading-relaxed mb-6">
                &ldquo;Having European red clay and panoramic indoor glass courts at the
                same club is unmatched. Our daughter went from unranked in 14U to top 15
                in Florida Sectionals within one season.&rdquo;
              </p>
              <footer className="text-xs text-white/85 pt-4 border-t border-white/20">
                <strong className="block text-sm font-bold text-white">
                  Dr. Claire &amp; Mateo Lin
                </strong>
                <span>Parents of Junior Academy Athlete</span>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* High-Impact Slanted Banner: JOIN THE CLUB */}
      <section className="py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-[1160px] mx-auto rounded-3xl p-8 md:p-14 bg-white/16 backdrop-blur-md border border-white/30 shadow-[0_30px_70px_rgba(15,41,66,0.35)]">
          <div className="max-w-2xl mb-8">
            <p className="text-xs md:text-sm font-bold uppercase tracking-widest text-[#FFD4C8] mb-2">
              04. Priority Court Access &amp; Member Pass
            </p>
            <h2 className="font-display-slanted text-[clamp(3rem,7vw,5.8rem)] leading-[0.9] text-white -skew-x-8 tracking-wide text-balance">
              JOIN THE CLUB
            </h2>
            <p className="mt-3 text-base text-white/90">
              Register your email for priority 7-day court booking windows, floodlit
              Friday doubles mixers, and complimentary 240fps serve evaluation.
              {selectedProgram
                ? ` Currently pre-selected track: ${selectedProgram.title}.`
                : ''}
            </p>
          </div>

          {joinedEmail ? (
            <div
              data-testid="club-signup-confirmation"
              className="bg-white text-[#0F2942] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />
                <div>
                  <h3 className="text-lg font-extrabold text-[#0F2942]">
                    Welcome to COURT ACTION Club
                  </h3>
                  <p className="text-xs text-slate-600">
                    Digital member pass &amp; court booking PIN dispatched to{' '}
                    <strong>{joinedEmail}</strong>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setJoinedEmail(null)}
                className="px-4 py-2 bg-[#0F2942] text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-[#1E78D6] transition-colors cursor-pointer shrink-0"
              >
                Register Another Player
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleJoinSubmit}
              noValidate
              suppressHydrationWarning
              className="space-y-4"
            >
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1">
                  <label htmlFor="club-signup-email" className="sr-only">
                    Email address for club membership
                  </label>
                  <input
                    id="club-signup-email"
                    type="email"
                    suppressHydrationWarning
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email for instant member court pass..."
                    className="w-full h-14 px-5 rounded-xl bg-white text-[#0F2942] placeholder:text-slate-400 font-semibold text-base focus:outline-2 focus:outline-[#E86A33]"
                  />
                </div>
                <button
                  type="submit"
                  className="h-14 px-8 bg-[#E86A33] hover:bg-[#d45a25] text-white font-extrabold text-sm md:text-base uppercase tracking-wider rounded-xl shadow-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Get Member Pass</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-center gap-2 text-sm font-semibold text-white bg-[#E86A33] px-4 py-3 rounded-xl"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}
            </form>
          )}
        </div>
      </section>

      {/* Clean Footer with Court Hours, Location & Links */}
      <footer className="border-t border-white/15 bg-[#081930] py-14 px-6 md:px-12 text-white/80">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5">
            <span className="font-display-slanted text-3xl text-white tracking-wider inline-block -skew-x-10 mb-3">
              COURT ACTION
            </span>
            <p className="text-sm text-white/75 max-w-sm leading-relaxed mb-5">
              High-performance championship tennis club featuring Cushioned DecoTurf
              Hard Courts, European Red Clay, and Panoramic Indoor Glass courts.
            </p>
            <div className="space-y-2 text-xs text-white/85">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#E86A33] shrink-0" />
                <span>450 Grand Slam Way, Key Biscayne, FL 33149</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#E86A33] shrink-0" />
                <span className="font-mono tabular-nums">
                  Court Hours: Mon–Sun 06:00 AM – 11:00 PM EST
                </span>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 grid grid-cols-2 gap-6 text-sm">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                Navigation
              </h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#hero"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('hero');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#programs"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('programs');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Programs
                  </a>
                </li>
                <li>
                  <a
                    href="#schedule"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('schedule');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Schedule
                  </a>
                </li>
                <li>
                  <a
                    href="#community"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('community');
                    }}
                    className="hover:text-white transition-colors"
                  >
                    Join Us
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
                Championship Surfaces
              </h3>
              <ul className="space-y-2 text-white/75">
                <li>Championship Hard Court</li>
                <li>Red Clay (Terre Battue)</li>
                <li>Indoor Glass Arena</li>
                <li>240fps Stroke Lab</li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3 text-sm">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Players Desk &amp; Stringing
            </h3>
            <p className="text-xs text-white/75 leading-relaxed mb-3">
              Tour-grade custom racket stringing (natural gut &amp; co-poly) ready in 45
              minutes.
            </p>
            <p className="font-mono text-sm font-bold text-white tabular-nums">
              (305) 555-0194
            </p>
            <p className="text-xs text-white/60 mt-1">concierge@courtaction.club</p>
          </div>
        </div>

        <div className="max-w-[1360px] mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© 2026 COURT ACTION Tennis Club. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="#community"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('community');
              }}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#community"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('community');
              }}
              className="hover:text-white transition-colors"
            >
              Court Etiquette
            </a>
            <a
              href="#community"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('community');
              }}
              className="hover:text-white transition-colors"
            >
              USTA Sanctioning
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
