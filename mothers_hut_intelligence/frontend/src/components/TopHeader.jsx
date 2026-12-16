import React from 'react'
import { Menu, UtensilsCrossed, CheckCircle2, CircleAlert } from 'lucide-react'

export default function TopHeader({ onOpenMenu, visionOnline }) {
  return (
    <header className="sticky top-0 z-20 border-b border-[#EAE3D9] bg-[#FAF7F2]/95 px-4 py-3.5 backdrop-blur-sm sm:px-6">
      <div className="flex w-full items-center justify-between">
        {/* Left: Hamburger + Brand */}
        <div className="flex items-center gap-3.5">
          <button
            onClick={onOpenMenu}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#63131B] text-white shadow-sm transition hover:bg-[#4D0E14] lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="hidden h-10 w-10 items-center justify-center rounded-xl bg-[#F3E9E6] text-[#63131B] sm:flex">
            <UtensilsCrossed className="h-5 w-5" />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#63131B] sm:text-xs">
              MOTHER&apos;S HUT INTELLIGENCE WORKSPACE
            </p>
            <p className="hidden text-xs text-[#6F5E60] sm:block">
              Autonomous Computer Vision &amp; Sentiment Verification
            </p>
          </div>
        </div>

        {/* Right: Vision Online Pill + Avatar */}
        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-2 rounded-full border px-2.5 py-1.5 text-[10px] font-medium sm:px-3.5 sm:text-xs ${
              visionOnline
                ? 'border-[#D4ECE0] bg-[#EFFAF4] text-[#15803D]'
                : 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C]'
            }`}
          >
            {visionOnline ? (
              <CheckCircle2 className="h-3.5 w-3.5" />
            ) : (
              <CircleAlert className="h-3.5 w-3.5" />
            )}
            <span>{visionOnline ? 'Vision Online' : 'Backend Offline'}</span>
          </div>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#63131B] text-xs font-bold text-white shadow-sm">
            M
          </div>
        </div>
      </div>
    </header>
  )
}
