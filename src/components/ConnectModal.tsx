import { useState } from 'react';
import { X, Copy, Check, Smartphone } from 'lucide-react';
import { SERVER_INFO, GAME_MODES } from '../data/serverData';

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ConnectModal({ isOpen, onClose }: ConnectModalProps) {
  const [copiedField, setCopiedField] = useState<'java' | 'bedrock' | null>(null);

  if (!isOpen) return null;

  const copyValue = async (val: string, field: 'java' | 'bedrock') => {
    try {
      await navigator.clipboard.writeText(val);
    } catch {
      // Fallback
    }
    setCopiedField(field);
    window.setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="connect-modal-title"
    >
      <div className="w-full max-w-xl bg-[#11141A] border border-white/12 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-white/8 flex items-center justify-between">
          <div>
            <p className="text-xs text-emerald-400 font-medium">Panduan Bergabung</p>
            <h2 id="connect-modal-title" className="font-display text-lg font-bold text-white">
              Masuk ke {SERVER_INFO.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan server"
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-[#161A22] border border-white/8">
              <p className="text-xs text-zinc-400 mb-1">Minecraft Java Edition</p>
              <p className="font-mono text-sm font-semibold text-white mb-3">
                {SERVER_INFO.javaIp}
              </p>
              <button
                type="button"
                onClick={() => copyValue(SERVER_INFO.javaIp, 'java')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 cursor-pointer"
              >
                {copiedField === 'java' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    IP Java Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Salin Alamat Java
                  </>
                )}
              </button>
            </div>

            <div className="p-4 rounded-xl bg-[#161A22] border border-white/8">
              <p className="text-xs text-zinc-400 mb-1">Minecraft Bedrock / HP</p>
              <p className="font-mono text-sm font-semibold text-white mb-0.5">
                {SERVER_INFO.bedrockIp}
              </p>
              <p className="font-mono text-xs text-zinc-400 mb-2.5 tabular-nums">
                Port: {SERVER_INFO.bedrockPort}
              </p>
              <button
                type="button"
                onClick={() =>
                  copyValue(`${SERVER_INFO.bedrockIp}:${SERVER_INFO.bedrockPort}`, 'bedrock')
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300 cursor-pointer"
              >
                {copiedField === 'bedrock' ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    IP &amp; Port Tersalin
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Salin IP Bedrock
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#161A22] border border-white/8">
            <div className="flex items-start gap-3">
              <Smartphone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-white mb-1">
                  Akses Web APK di Ponsel
                </p>
                <p className="text-xs text-zinc-300 leading-relaxed">
                  Buka halaman ini di Chrome atau Safari ponsel Anda, lalu pilih{' '}
                  <strong className="text-white">Tambahkan ke Layar Utama (Add to Home Screen)</strong>{' '}
                  untuk memasang portal Web APK Susyandriani072 SMP sebagai pintasan aplikasi.
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-zinc-300 mb-2">
              Daftar Perintah Warp Lobby
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {GAME_MODES.map((m) => (
                <div
                  key={m.id}
                  className="px-3 py-2 rounded-lg bg-[#161A22] border border-white/8 text-xs"
                >
                  <span className="block text-zinc-400 truncate">{m.name}</span>
                  <code className="font-mono text-emerald-400">{m.warpCommand}</code>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
