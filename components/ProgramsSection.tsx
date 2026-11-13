'use client';

import React, {useState} from 'react';
import {ArrowUpRight, Check} from 'lucide-react';
import {
  TENNIS_PROGRAMS,
  ProgramCategory,
  TennisProgram,
  filterPrograms,
} from '@/lib/court-data';

interface ProgramsSectionProps {
  selectedProgramId: string | null;
  onSelectProgram: (program: TennisProgram) => void;
}

export default function ProgramsSection({
  selectedProgramId,
  onSelectProgram,
}: ProgramsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProgramCategory>('all');

  const visiblePrograms = filterPrograms(TENNIS_PROGRAMS, activeCategory);

  const filterButtons: {label: string; value: ProgramCategory}[] = [
    {label: 'All Programs (3)', value: 'all'},
    {label: 'Junior Academy', value: 'junior'},
    {label: 'Pro Telemetry', value: 'pro'},
    {label: 'Evening Social', value: 'adult'},
  ];

  return (
    <section
      id="programs"
      data-testid="section-programs"
      className="relative py-24 md:py-32 px-6 md:px-12 bg-gradient-to-b from-[#5EB5F7] via-[#2B8AE3] to-[#1E78D6] overflow-hidden"
    >
      {/* Subtle procedural cloud wisps in background */}
      <div className="absolute -top-20 left-1/4 w-[580px] h-[220px] rounded-full bg-white/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-12 right-8 w-[500px] h-[240px] rounded-full bg-white/12 blur-3xl pointer-events-none" />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-widest uppercase text-white/85 mb-3">
              01. High-Performance Training Pathways
            </p>
            <h2 className="font-display-slanted text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] text-white -skew-x-8 tracking-wide text-balance">
              ELEVATE YOUR COURT GAME
            </h2>
            <p className="mt-4 text-base md:text-lg text-white/90 leading-relaxed max-w-[64ch]">
              Engineered on championship surfaces with 240fps optical stroke telemetry,
              tour-proven footwork progressions, and floodlit evening matchplay.
            </p>
          </div>

          {/* Interactive Segmented Filter Bar */}
          <div
            role="group"
            aria-label="Filter tennis programs by track"
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#0F2942]/25 backdrop-blur-md border border-white/25 self-start lg:self-end"
          >
            {filterButtons.map((btn) => {
              const active = activeCategory === btn.value;
              return (
                <button
                  key={btn.value}
                  type="button"
                  onClick={() => setActiveCategory(btn.value)}
                  className={`px-4 py-2 text-xs md:text-sm font-semibold rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0F2942] shadow-sm'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Glassmorphic Program Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {visiblePrograms.map((program, idx) => {
            const isSelected = selectedProgramId === program.id;

            return (
              <article
                key={program.id}
                data-testid={`program-card-${program.id}`}
                className={`group rounded-2xl p-6 md:p-7 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1.5 backdrop-blur-md shadow-[0_20px_45px_rgba(15,41,66,0.16)] ${
                  isSelected
                    ? 'bg-white/24 border border-white/75'
                    : 'bg-white/16 border border-white/30'
                }`}
              >
                <div>
                  {/* Dynamic Tennis Action SVG Illustration Header with Clipped Diagonal Edge & Kinetic Hover Zoom */}
                  <div className="relative h-56 w-full mb-6 overflow-hidden rounded-xl clip-diagonal-card bg-[#0F2942]">
                    <div
                      className={`w-full h-full relative transition-transform duration-500 ease-out group-hover:scale-105 flex items-center justify-center overflow-hidden ${
                        idx === 0
                          ? 'bg-[linear-gradient(135deg,#B84224_0%,#E86A33_55%,#1E78D6_100%)]'
                          : idx === 1
                          ? 'bg-[linear-gradient(135deg,#0F2942_0%,#1E78D6_55%,#5EB5F7_100%)]'
                          : 'bg-[linear-gradient(135deg,#09192E_0%,#144985_52%,#E86A33_100%)]'
                      }`}
                    >
                      {/* Dynamic Court Perspective, Racket & Ball Trajectory Graphic */}
                      <svg
                        viewBox="0 0 400 220"
                        className="absolute inset-0 w-full h-full"
                        fill="none"
                        aria-hidden="true"
                      >
                        {/* Court Perspective Lines */}
                        <path
                          d="M35 210 L125 48 L275 48 L365 210 Z"
                          stroke="rgba(255,255,255,0.35)"
                          strokeWidth="2.5"
                        />
                        <line
                          x1="80"
                          y1="128"
                          x2="320"
                          y2="128"
                          stroke="rgba(255,255,255,0.35)"
                          strokeWidth="2"
                        />
                        <line
                          x1="200"
                          y1="48"
                          x2="200"
                          y2="128"
                          stroke="rgba(255,255,255,0.35)"
                          strokeWidth="2"
                        />
                        {/* Net mesh line */}
                        <line
                          x1="55"
                          y1="95"
                          x2="345"
                          y2="95"
                          stroke="rgba(255,255,255,0.65)"
                          strokeWidth="3"
                        />

                        {/* Kinetic Racket Head & Strings */}
                        <g
                          transform={
                            idx === 0
                              ? 'translate(135, 36) rotate(-18)'
                              : idx === 1
                              ? 'translate(150, 28) rotate(14)'
                              : 'translate(140, 32) rotate(-10)'
                          }
                        >
                          <ellipse
                            cx="50"
                            cy="44"
                            rx="32"
                            ry="42"
                            stroke="white"
                            strokeWidth="4"
                            fill="rgba(255,255,255,0.08)"
                          />
                          <line
                            x1="34"
                            y1="10"
                            x2="34"
                            y2="78"
                            stroke="rgba(255,255,255,0.3)"
                            strokeWidth="1"
                          />
                          <line
                            x1="50"
                            y1="4"
                            x2="50"
                            y2="84"
                            stroke="rgba(255,255,255,0.3)"
                            strokeWidth="1"
                          />
                          <line
                            x1="66"
                            y1="10"
                            x2="66"
                            y2="78"
                            stroke="rgba(255,255,255,0.3)"
                            strokeWidth="1"
                          />
                          <line
                            x1="20"
                            y1="30"
                            x2="80"
                            y2="30"
                            stroke="rgba(255,255,255,0.3)"
                            strokeWidth="1"
                          />
                          <line
                            x1="18"
                            y1="46"
                            x2="82"
                            y2="46"
                            stroke="rgba(255,255,255,0.3)"
                            strokeWidth="1"
                          />
                          <line
                            x1="22"
                            y1="62"
                            x2="78"
                            y2="62"
                            stroke="rgba(255,255,255,0.3)"
                            strokeWidth="1"
                          />
                          <path
                            d="M42 84 L50 112 L58 84"
                            stroke="white"
                            strokeWidth="4"
                          />
                        </g>

                        {/* High-Speed Ball Trajectory Arc */}
                        <path
                          d={
                            idx === 0
                              ? 'M68 188 Q190 18 312 152'
                              : idx === 1
                              ? 'M56 178 Q210 -8 338 162'
                              : 'M84 185 Q205 28 326 142'
                          }
                          stroke="#D9F02B"
                          strokeWidth="3.5"
                          strokeDasharray="7 5"
                        />
                        <circle
                          cx={idx === 0 ? 312 : idx === 1 ? 338 : 326}
                          cy={idx === 0 ? 152 : idx === 1 ? 162 : 142}
                          r="9"
                          fill="#D9F02B"
                        />
                      </svg>
                    </div>

                    {/* Measured contrast scrim for text legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/90 via-[#0F2942]/25 to-transparent" />

                    {/* Terracotta top slash */}
                    <div className="absolute top-0 right-0 w-24 h-1.5 bg-[#E86A33] group-hover:w-36 transition-all duration-200" />

                    {/* Clean unboxed editorial index & price inside image bottom */}
                    <div className="absolute bottom-3.5 left-4 right-6 flex items-baseline justify-between text-white">
                      <span className="font-mono text-xs font-bold tracking-wider uppercase text-white/95">
                        {program.number} · {program.intensity}
                      </span>
                      <span className="font-mono text-lg font-bold tabular-nums text-white">
                        ${program.pricePerSession}
                        <span className="text-xs font-normal text-white/80">
                          /session
                        </span>
                      </span>
                    </div>
                  </div>

                  {/* Clean Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-white/85 mb-2.5">
                    <span>{program.ageOrLevel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      {program.spotsRemaining} spots left
                    </span>
                  </div>

                  {/* Card Title */}
                  <h3 className="text-2xl font-extrabold text-white tracking-tight mb-2.5">
                    {program.title}
                  </h3>

                  {/* Schedule summary */}
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FFE2D9] mb-3.5">
                    {program.scheduleSummary} · {program.coachLead}
                  </p>

                  {/* Body Description */}
                  <p className="text-[15px] text-white/90 leading-relaxed mb-5">
                    {program.description}
                  </p>

                  {/* Curated Drill Outcomes */}
                  <ul className="space-y-2 mb-7 border-t border-white/20 pt-4">
                    {program.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-xs md:text-sm text-white/95 flex items-start gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="text-[#FFE2D9] font-mono font-bold"
                        >
                          /
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Primary Interactive Card CTA with Terracotta Hover */}
                <button
                  type="button"
                  onClick={() => onSelectProgram(program)}
                  className={`w-full py-3.5 px-5 rounded-xl font-bold text-sm tracking-wide flex items-center justify-between transition-all duration-150 cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#E86A33] text-white shadow-lg'
                      : 'bg-white text-[#0F2942] hover:bg-[#E86A33] hover:text-white'
                  }`}
                >
                  <span>
                    {isSelected
                      ? 'Selected for Enrollment'
                      : `Reserve ${program.title}`}
                  </span>
                  {isSelected ? (
                    <Check className="w-4 h-4 shrink-0" />
                  ) : (
                    <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
