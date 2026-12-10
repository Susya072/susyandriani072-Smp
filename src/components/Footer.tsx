import { SERVER_INFO } from '../data/serverData';

export function Footer() {
  return (
    <footer className="bg-[#0B0D10] py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-display text-base font-bold text-white">
            {SERVER_INFO.name}
          </p>
          <p className="text-xs text-zinc-400 mt-1">
            Pemilik Server {SERVER_INFO.owner} · IP{' '}
            <span className="font-mono text-zinc-300">{SERVER_INFO.javaIp}</span>
          </p>
        </div>

        <nav
          aria-label="Navigasi footer"
          className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-400"
        >
          <a href="#mode" className="hover:text-white transition-colors">
            Mode &amp; Lobby
          </a>
          <a href="#shop" className="hover:text-white transition-colors">
            Shop
          </a>
          <a href="#vote" className="hover:text-white transition-colors">
            Vote Server
          </a>
          <a href="#staf" className="hover:text-white transition-colors">
            Daftar Staf
          </a>
          <a href="#komunitas" className="hover:text-white transition-colors">
            Discord · TikTok · YouTube
          </a>
        </nav>

        <p className="text-xs text-zinc-500">
          &copy; {new Date().getFullYear()} {SERVER_INFO.name}. Bukan produk resmi Mojang.
        </p>
      </div>
    </footer>
  );
}
