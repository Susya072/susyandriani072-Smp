import { useState } from 'react';
import { Award, Check, ArrowUpRight } from 'lucide-react';
import { VOTE_SITES } from '../data/serverData';

interface VoteSectionProps {
  minecraftNick: string;
  onChangeNick: (nick: string) => void;
}

export function VoteSection({ minecraftNick, onChangeNick }: VoteSectionProps) {
  const [votedIds, setVotedIds] = useState<string[]>([]);
  const [voteStreak, setVoteStreak] = useState(0);
  const [errorMsg, setErrorMsg] = useState(false);

  const handleVote = (siteId: string) => {
    if (!minecraftNick.trim()) {
      setErrorMsg(true);
      const input = document.getElementById('vote-mc-nick');
      input?.focus();
      return;
    }
    setErrorMsg(false);
    if (!votedIds.includes(siteId)) {
      setVotedIds((prev) => [...prev, siteId]);
      setVoteStreak((prev) => prev + 1);
    }
  };

  return (
    <section id="vote" className="py-16 lg:py-24 border-b border-white/8 bg-[#0B0D10]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-emerald-400 mb-2">
              Vote Server Harian
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-4"
              style={{ textWrap: 'balance' }}
            >
              Vote Susyandriani072 SMP dan Klaim Hadiah In-Game
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed mb-6">
              Setiap suara membantu memperluas komunitas Susyandriani072 SMP. Hadiah dikirim langsung
              ke kotak hadiah Lobby Mod setelah kamu menyelesaikan vote.
            </p>

            <div className="p-5 rounded-xl bg-[#11141A] border border-white/8 space-y-4">
              <div>
                <label
                  htmlFor="vote-mc-nick"
                  className="block text-xs font-medium text-zinc-300 mb-2"
                >
                  Username Minecraft Penerima Hadiah
                </label>
                <input
                  id="vote-mc-nick"
                  type="text"
                  value={minecraftNick}
                  onChange={(e) => {
                    onChangeNick(e.target.value);
                    if (e.target.value.trim()) setErrorMsg(false);
                  }}
                  placeholder="Masukkan username kamu"
                  className={`w-full px-3.5 py-2.5 text-sm bg-[#161A22] border rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    errorMsg ? 'border-amber-500' : 'border-white/12'
                  }`}
                />
                {errorMsg && (
                  <p className="text-xs text-amber-400 mt-1.5" role="alert">
                    Isi username Minecraft agar hadiah vote tercatat ke akunmu.
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-white/8 flex items-center justify-between text-sm">
                <span className="text-zinc-400">Progress Vote Hari Ini</span>
                <span className="font-mono font-semibold text-emerald-400 tabular-nums">
                  {votedIds.length} / {VOTE_SITES.length} Situs
                </span>
              </div>

              {voteStreak > 0 && (
                <div className="flex items-center gap-2.5 text-xs text-zinc-200 pt-1">
                  <Award className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>
                    Hadiah tercatat untuk <strong className="font-mono">{minecraftNick}</strong>: +{voteStreak}x Vote Key &amp; +{voteStreak * 5000} Coin
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {VOTE_SITES.map((site, idx) => {
              const hasVoted = votedIds.includes(site.id);
              return (
                <div
                  key={site.id}
                  className="p-6 rounded-xl bg-[#11141A] border border-white/8 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-400 mb-2">
                      <span>Portal 0{idx + 1} · {site.domain}</span>
                      <span className="tabular-nums">Reset {site.cooldownHours}j</span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white mb-2">
                      {site.name}
                    </h3>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      Hadiah: {site.rewardSummary}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/8 flex items-center justify-between gap-3">
                    <a
                      href={site.voteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap"
                    >
                      Buka Situs
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleVote(site.id)}
                      disabled={hasVoted}
                      className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        hasVoted
                          ? 'bg-[#161A22] border border-emerald-500/40 text-emerald-400 cursor-default'
                          : 'bg-emerald-500 hover:bg-emerald-400 text-[#04150E]'
                      }`}
                    >
                      {hasVoted ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Hadiah Diklaim
                        </>
                      ) : (
                        'Vote & Klaim'
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
