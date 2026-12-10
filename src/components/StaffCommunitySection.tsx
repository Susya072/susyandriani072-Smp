import { ArrowUpRight, Shield, Wrench, MessageSquare, Video, Film } from 'lucide-react';
import { STAFF_MEMBERS, SOCIAL_CHANNELS, SERVER_INFO } from '../data/serverData';

export function StaffCommunitySection() {
  const getSocialIcon = (platform: 'Discord' | 'TikTok' | 'YouTube') => {
    switch (platform) {
      case 'Discord':
        return <MessageSquare className="w-5 h-5 text-emerald-400" aria-hidden="true" />;
      case 'TikTok':
        return <Film className="w-5 h-5 text-emerald-400" aria-hidden="true" />;
      case 'YouTube':
        return <Video className="w-5 h-5 text-emerald-400" aria-hidden="true" />;
    }
  };

  return (
    <>
      <section id="staf" className="py-16 lg:py-24 border-b border-white/8 bg-[#0E1117]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-medium text-emerald-400 mb-2">
                Tim Pengembangan & Pengelola
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Pemilik Server & Daftar Staf Susyandriani072 SMP
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md leading-relaxed">
              Seluruh mode permainan, Lobby Mod, hingga pemeliharaan server dikembangkan secara aktif
              oleh <strong className="text-white">{SERVER_INFO.owner}</strong> bersama jajaran staf terverifikasi.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STAFF_MEMBERS.map((member) => (
              <article
                key={member.id}
                className={`p-6 rounded-xl border flex flex-col justify-between gap-4 ${
                  member.isOwner
                    ? 'bg-[#161A22] border-emerald-500/40 md:col-span-2 lg:col-span-1'
                    : 'bg-[#11141A] border-white/8'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="text-xs font-medium text-zinc-400">
                      {member.division}
                    </span>
                    {member.isOwner ? (
                      <Shield className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <Wrench className="w-4 h-4 text-zinc-500 shrink-0" aria-hidden="true" />
                    )}
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mb-1">
                    {member.username}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-400 mb-3">
                    {member.role}
                  </p>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {member.focus}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/8 flex items-center justify-between text-xs">
                  <span className="text-zinc-400">Discord Resmi</span>
                  <span className="font-mono text-zinc-200">{member.discordTag}</span>
                </div>
              </article>
            ))}

            <div className="p-6 rounded-xl bg-[#11141A] border border-white/8 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-zinc-400 mb-3">
                  Rekrutmen Staf & Builder
                </p>
                <h3 className="font-display text-xl font-bold text-white mb-2">
                  Ingin Mengembangkan Server?
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Pendaftaran Moderator, Builder Lobby, dan Developer Modpack dibuka berkala melalui
                  server Discord resmi bersama pemilik server Susya072.
                </p>
              </div>
              <div className="pt-4 border-t border-white/8">
                <a
                  href={SERVER_INFO.discordInvite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  Ajukan Lamaran via Discord Susya072
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="komunitas" className="py-16 lg:py-24 border-b border-white/8 bg-[#0B0D10]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-10">
            <p className="text-xs font-medium text-emerald-400 mb-2">
              Komunitas & Kanal Resmi
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Terhubung di Discord Susya072, TikTok, dan YouTube
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SOCIAL_CHANNELS.map((channel) => (
              <div
                key={channel.id}
                className="p-6 rounded-xl bg-[#11141A] border border-white/8 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="text-xs font-medium text-zinc-400">
                      {channel.platform}
                    </span>
                    {getSocialIcon(channel.platform)}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-1">
                    {channel.title}
                  </h3>
                  <p className="font-mono text-xs text-emerald-400 mb-3">
                    {channel.handle}
                  </p>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {channel.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/8">
                  <a
                    href={channel.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg bg-[#161A22] border border-white/10 hover:border-emerald-500/50 text-xs font-semibold text-white transition-colors"
                  >
                    <span>{channel.actionLabel}</span>
                    <ArrowUpRight className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
