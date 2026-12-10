import { useState } from 'react';
import { Check, Copy, Compass } from 'lucide-react';
import { GAME_MODES, GameMode } from '../data/serverData';
import { ImageWithFallback } from './ImageWithFallback';

export function ModesSection() {
  const [selectedId, setSelectedId] = useState<string>(GAME_MODES[0].id);
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

  const activeMode: GameMode =
    GAME_MODES.find((m) => m.id === selectedId) ?? GAME_MODES[0];

  const handleCopyCommand = async (cmd: string) => {
    try {
      await navigator.clipboard.writeText(cmd);
    } catch {
      // Clipboard fallback
    }
    setCopiedCommand(cmd);
    window.setTimeout(() => setCopiedCommand(null), 1800);
  };

  return (
    <section id="mode" className="py-16 lg:py-24 border-b border-white/8 bg-[#0B0D10]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-emerald-400 mb-2">
              Eksplorasi Dunia & Hub Khusus
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Mode Permainan dan Lobby Terdedikasi
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
            Setiap mode di Susyandriani072 SMP memiliki area lobby sendiri untuk persiapan perlengkapan,
            perdagangan, dan koordinasi tim sebelum terjun ke dunia utama.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Pilih mode permainan"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#11141A] border border-white/8 rounded-xl mb-8"
        >
          {GAME_MODES.map((mode) => {
            const isActive = mode.id === activeMode.id;
            return (
              <button
                key={mode.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedId(mode.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  isActive
                    ? 'bg-emerald-500 text-[#04150E] font-semibold'
                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {mode.index}. {mode.name}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#11141A] border border-white/8 rounded-xl overflow-hidden">
          <div className="lg:col-span-7 relative min-h-[260px] lg:min-h-[420px]">
            <ImageWithFallback
              src={activeMode.image}
              alt={activeMode.imageAlt}
              className="w-full h-full lg:h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#11141A] via-[#11141A]/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#11141A]/35"
            />
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400 mb-3">
                <span>{activeMode.lobbyName}</span>
                <span aria-hidden="true">·</span>
                <span>{activeMode.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeMode.version}</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-white tracking-tight mb-3">
                {activeMode.index}. {activeMode.name}
              </h3>

              <p className="text-sm text-zinc-300 leading-relaxed mb-5">
                {activeMode.summary}
              </p>

              <div className="pt-4 border-t border-white/8 mb-5">
                <p className="text-xs font-semibold text-zinc-200 mb-1.5">
                  Fasilitas Lobby ({activeMode.lobbyName})
                </p>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {activeMode.lobbyDetails}
                </p>
              </div>

              <ul className="space-y-2 mb-6">
                {activeMode.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm text-zinc-300"
                  >
                    <Compass
                      className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/8 flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="block text-xs text-zinc-400">Perintah Teleportasi</span>
                <code className="font-mono text-sm font-medium text-emerald-400">
                  {activeMode.warpCommand}
                </code>
              </div>

              <button
                type="button"
                onClick={() => handleCopyCommand(activeMode.warpCommand)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#161A22] border border-white/12 hover:border-emerald-500/50 text-xs font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedCommand === activeMode.warpCommand ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    Perintah Disalin
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
                    Salin Perintah
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {GAME_MODES.map((mode) => {
            const isSelected = mode.id === activeMode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setSelectedId(mode.id)}
                className={`text-left p-5 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  isSelected
                    ? 'bg-[#161A22] border-emerald-500/50'
                    : 'bg-[#11141A] border-white/8 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-400 mb-2">
                  <span>{mode.lobbyName}</span>
                  <span className="font-mono text-emerald-400">{mode.warpCommand}</span>
                </div>
                <p className="font-display text-base font-semibold text-white mb-1.5">
                  {mode.index}. {mode.name}
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed line-clamp-2">
                  {mode.summary}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
