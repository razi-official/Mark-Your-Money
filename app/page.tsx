import MainMenuClient from "../components/MainMenuClient";
import { TEXTS } from "../lib/texts";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute -top-24 -right-32 h-64 w-64 rounded-full bg-mint opacity-50 blur-2xl" />
      <div className="absolute bottom-10 -left-24 h-72 w-72 rounded-full bg-accentSoft opacity-60 blur-3xl" />

      <section className="max-w-6xl mx-auto px-6 py-16 lg:py-24 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] items-center">
        <div className="space-y-6 reveal">
          <p className="text-sm uppercase tracking-[0.45em] text-sky">FINANCIAL LITERACY</p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-ink text-shadow">
            {TEXTS.title}
          </h1>
          <p className="max-w-xl text-lg md:text-xl leading-relaxed whitespace-pre-line">
            {TEXTS.quote}
          </p>
          <div>
            <MainMenuClient />
          </div>
        </div>

        <div className="card-panel rounded-2xl p-6 md:p-8 space-y-6 reveal">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky">Panduan Bajet</p>
              <h2 className="font-display text-3xl text-ink">Split Guidance</h2>
            </div>
            <div className="h-12 w-12 rounded-full bg-sand/80" />
          </div>

          <div className="grid gap-4">
            {TEXTS.splitGuidanceLabels.map((label, index) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-xl border border-ink/10 bg-white/70 px-4 py-3"
              >
                <span className="text-base font-medium">{label}</span>
                <span className="font-display text-2xl text-accent">
                  {TEXTS.splitNumbers[index]}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-sky/10 px-4 py-3 text-sm leading-relaxed">
            Gunakan panduan ini untuk menyeimbangkan Simpanan, Komitmen, dan Belanja.
          </div>
        </div>
      </section>
    </div>
  );
}
