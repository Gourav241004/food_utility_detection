import React from 'react'
import { ArrowRight, ArrowUpRight, Camera, Sparkles, Utensils } from 'lucide-react'

export default function WelcomePage({ data, onLaunchVerifier, onOpenOverview }) {
  return (
    <div className="w-full px-4 py-8 sm:px-6">
      <section className="relative grid min-h-[420px] overflow-hidden rounded-[28px] bg-[#F8E9D9] px-6 py-8 sm:px-10 sm:py-10 lg:min-h-[480px] lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-12">
        <div className="relative z-10 max-w-xl">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E8C9A8] bg-[#FFF8EF]/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#63131B] sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-[#B86B2B]" />
            A warmer kind of restaurant intelligence
          </div>
          <h1 className="max-w-lg font-serif text-4xl font-bold leading-[1.08] text-[#63131B] sm:text-5xl lg:text-6xl">
            A happier table starts with a little insight.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-6 text-[#6F5E60] sm:text-base">
            Understand every guest experience, spot food waste, and help your team
            make each visit feel like home.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={onLaunchVerifier}
              className="inline-flex items-center gap-2 rounded-full bg-[#63131B] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#4D0E14]"
            >
              <Camera className="h-4 w-4" />
              Start a meal scan
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              onClick={onOpenOverview}
              className="inline-flex items-center gap-2 rounded-full border border-[#DDBB98] bg-[#FFF8EF]/75 px-5 py-3 text-sm font-semibold text-[#63131B] transition hover:bg-white"
            >
              Today&apos;s overview
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative mt-10 flex min-h-[250px] items-center justify-center lg:mt-0">
          <div className="absolute h-56 w-56 rounded-full bg-[#F2C98F]/70 sm:h-64 sm:w-64 lg:h-72 lg:w-72" />
          <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-[10px] border-white/80 bg-[#FFF8EF] shadow-[0_20px_45px_rgba(99,19,27,0.12)] sm:h-52 sm:w-52">
            <div className="flex h-32 w-32 items-center justify-center rounded-full border border-[#EAD9C6] bg-[#F8E9D9] sm:h-40 sm:w-40">
              <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full bg-[#63131B] text-center text-white shadow-lg sm:h-24 sm:w-24">
                <Utensils className="mb-1 h-5 w-5 text-[#F5C451]" />
                <span className="font-serif text-sm font-bold">Made with</span>
                <span className="font-serif text-sm font-bold">care</span>
              </div>
            </div>
          </div>
          <div className="absolute left-0 top-5 rounded-2xl border border-[#F0E2D3] bg-white px-4 py-3 shadow-lg sm:left-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#8C7A7C]">
              Guest happiness
            </p>
            <p className="mt-1 font-serif text-2xl font-bold text-[#63131B]">
              {data ? `${data.satisfaction_ratio}%` : '—'}
              <span className="ml-1 text-xs font-medium text-[#15803D]">today</span>
            </p>
          </div>
          <div className="absolute bottom-1 right-0 rounded-2xl border border-[#F0E2D3] bg-white px-4 py-3 shadow-lg sm:right-4">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#8C7A7C]">
              Meals observed
            </p>
            <p className="mt-1 font-serif text-2xl font-bold text-[#63131B]">
              {data ? data.total_plates : '—'}
              <span className="ml-1 text-xs font-medium text-[#8C7A7C]">plates</span>
            </p>
          </div>
          <span className="absolute right-8 top-7 h-3 w-3 rounded-full bg-[#E9A94F]" />
          <span className="absolute bottom-4 left-8 h-2 w-2 rounded-full bg-[#63131B]/35" />
        </div>
      </section>
    </div>
  )
}
