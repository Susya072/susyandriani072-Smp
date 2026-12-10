import { useState } from 'react';
import { Check, Copy, ArrowRight } from 'lucide-react';
import { SERVER_INFO } from '../data/serverData';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  onOpenConnect: () => void;
}

export function HeroSection({ onOpenConnect }: HeroSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyIp = async () => {
    try {
      await navigator.clipboard.writeText(SERVER_INFO.javaIp);
    } catch {
      // Fallback handled visually below
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="beranda"
      className="relative border-b border-white/8 bg-[#0B0D10] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-zinc-400 tracking-wide mb-4">
              Server Minecraft Indonesia · Pemilik {SERVER_INFO.owner} · {SERVER_INFO.supportedVersions}
            </p>

            <h1
              className="font-display font-bold text-white tracking-tight leading-[1.08] mb-5"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              Enam Dunia Dalam Satu Jaringan Susyandriani072 SMP
            </h1>

            <p className="text-base text-zinc-300 leading-relaxed max-w-xl mb-8">
              Terhubung dari pusat Lobby Mod menuju Survival War, Survival MMORPG, Survival Vanilla,
              Tycoon, dan One Block. Kelola rank, coin, serta vote akunmu langsung dari satu portal web.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <button
                type="button"
                onClick={handleCopyIp}
                className="inline-flex items-center gap-3 px-4 py-2.5 rounded-lg bg-[#161A22] border border-white/12 hover:border-emerald-500/50 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <span className="font-mono text-sm font-medium text-white tabular-nums">
                  {SERVER_INFO.javaIp}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400 whitespace-nowrap shrink-0">
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Salin IP
                    </>
                  )}
                </span>
              </button>

              <a
                href="#shop"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#04150E] text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
              >
                Buka Platform Shop
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenConnect}
                className="inline-flex items-center px-4 py-2.5 rounded-lg border border-white/12 hover:border-white/25 text-sm font-medium text-zinc-200 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Panduan Masuk & Web APK
              </button>
            </div>

            <div className="pt-6 border-t border-white/8 grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <p className="font-display text-xl font-semibold text-white tabular-nums">6 Mode</p>
                <p className="text-xs text-zinc-400 mt-0.5">Lobby terintegrasi</p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-white tabular-nums">Port 19132</p>
                <p className="text-xs text-zinc-400 mt-0.5">Dukungan Bedrock</p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-white">Susya072</p>
                <p className="text-xs text-zinc-400 mt-0.5">Pemilik server</p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-white">24/7 Aktif</p>
                <p className="text-xs text-zinc-400 mt-0.5">Region Asia Tenggara</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-xl overflow-hidden border border-white/10 bg-[#11141A] min-h-[280px] lg:min-h-[420px]">
              <ImageWithFallback
                src="/src/assets/images/hero_smp_citadel_1795527539023.jpg"
                alt="Benteng pusat Lobby Mod Susyandriani072 SMP di atas tebing batu"
                className="w-full h-full lg:h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/90 via-[#0B0D10]/20 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-emerald-400 mb-1">
                    Lobby Mod · Central Hub
                  </p>
                  <p className="text-sm text-zinc-200 max-w-md">
                    Titik awal seluruh pemain sebelum berpindah ke War, MMORPG, Vanilla, Tycoon, atau One Block.
                  </p>
                </div>
                <a
                  href="#mode"
                  className="text-xs font-semibold text-white underline underline-offset-4 hover:text-emerald-400 transition-colors whitespace-nowrap shrink-0"
                >
                  Lihat Semua Mode
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
