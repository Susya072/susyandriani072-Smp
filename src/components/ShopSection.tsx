import { useState } from 'react';
import { ShoppingBag, Check, User, ChevronRight, X } from 'lucide-react';
import { SHOP_ITEMS, ShopCategory, ShopItem, formatIdr } from '../data/serverData';
import { ImageWithFallback } from './ImageWithFallback';

interface ShopSectionProps {
  minecraftNick: string;
  onChangeNick: (nick: string) => void;
  cartCount: number;
  onAddToCart: (item: ShopItem) => void;
  onOpenCart: () => void;
}

const CATEGORIES: { id: ShopCategory; label: string }[] = [
  { id: 'ranks', label: 'Ranks' },
  { id: 'coin', label: 'Coin' },
  { id: 'credits', label: 'Credits' },
];

export function ShopSection({
  minecraftNick,
  onChangeNick,
  cartCount,
  onAddToCart,
  onOpenCart,
}: ShopSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ShopCategory>('ranks');
  const [addedId, setAddedId] = useState<string | null>(null);
  const [inspectItem, setInspectItem] = useState<ShopItem | null>(null);
  const [nickWarning, setNickWarning] = useState(false);

  const filteredItems = SHOP_ITEMS.filter((item) => item.category === activeCategory);

  const handleAdd = (item: ShopItem) => {
    if (!minecraftNick.trim()) {
      setNickWarning(true);
      const input = document.getElementById('shop-mc-nick');
      input?.focus();
      return;
    }
    setNickWarning(false);
    onAddToCart(item);
    setAddedId(item.id);
    window.setTimeout(() => setAddedId(null), 1400);
  };

  return (
    <section id="shop" className="py-16 lg:py-24 border-b border-white/8 bg-[#0E1117]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-emerald-400 mb-2">
              Platform Shop Resmi
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Ranks, Coin, dan Store Credits
            </h2>
            <p className="text-sm text-zinc-400 mt-2 max-w-xl leading-relaxed">
              Dukung operasional Susyandriani072 SMP dan dapatkan akses fitur lintas lobby, Coin ekonomi
              in-game, serta Credits untuk kosmetik di Lobby Mod.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <label htmlFor="shop-mc-nick" className="sr-only">
                Username Minecraft Anda
              </label>
              <User
                className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="shop-mc-nick"
                type="text"
                value={minecraftNick}
                onChange={(e) => {
                  onChangeNick(e.target.value);
                  if (e.target.value.trim()) setNickWarning(false);
                }}
                placeholder="Username Minecraft (contoh: Susya072)"
                className={`w-full sm:w-72 pl-10 pr-4 py-2.5 text-sm bg-[#161A22] border rounded-lg text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  nickWarning ? 'border-amber-500' : 'border-white/12'
                }`}
              />
            </div>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-lg bg-[#161A22] border border-white/12 hover:border-emerald-500/50 text-sm font-semibold text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <ShoppingBag className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              <span>Keranjang</span>
              <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {nickWarning && (
          <p className="mb-6 text-xs font-medium text-amber-400" role="alert">
            Masukkan Username Minecraft kamu terlebih dahulu sebelum menambahkan item ke keranjang.
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="Kategori Platform Shop"
            className="inline-flex items-center gap-1 p-1 bg-[#161A22] border border-white/8 rounded-lg"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    isActive
                      ? 'bg-emerald-500 text-[#04150E] font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-zinc-400">
            Pengiriman otomatis ke akun Java maupun Bedrock (tambahkan awalan titik jika Bedrock, misal{' '}
            <span className="font-mono text-zinc-200">.NamaAkun</span>)
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => {
            const isAdded = addedId === item.id;
            return (
              <article
                key={item.id}
                className="flex flex-col bg-[#11141A] border border-white/8 rounded-xl overflow-hidden hover:border-white/20 transition-transform duration-150 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] w-full bg-[#161A22] overflow-hidden border-b border-white/8">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover"
                    fallbackTitle={item.name}
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-400 mb-1.5">
                      <span>{item.subtitle}</span>
                      {item.highlight && (
                        <span className="text-emerald-400 font-medium">{item.highlight}</span>
                      )}
                    </div>

                    <div className="flex items-baseline justify-between gap-3 mb-4">
                      <h3 className="font-display text-lg font-semibold text-white">
                        {item.name}
                      </h3>
                      <span className="font-mono text-base font-semibold text-emerald-400 tabular-nums whitespace-nowrap shrink-0">
                        {formatIdr(item.priceIdr)}
                      </span>
                    </div>

                    <ul className="space-y-1.5 mb-5">
                      {item.perks.slice(0, 3).map((perk) => (
                        <li key={perk} className="text-xs text-zinc-300 leading-relaxed">
                          · {perk}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/8 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setInspectItem(item)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Detail Keuntungan
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAdd(item)}
                      className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 ${
                        isAdded
                          ? 'bg-emerald-400 text-[#04150E]'
                          : 'bg-emerald-500 hover:bg-emerald-400 text-[#04150E]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          Ditambahkan
                        </>
                      ) : (
                        'Tambah ke Keranjang'
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {inspectItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspect-item-title"
        >
          <div className="w-full max-w-lg bg-[#11141A] border border-white/12 rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/8">
              <div>
                <p className="text-xs text-zinc-400">{inspectItem.subtitle}</p>
                <h3 id="inspect-item-title" className="font-display text-lg font-bold text-white">
                  {inspectItem.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectItem(null)}
                aria-label="Tutup detail produk"
                className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-white/8">
                <span className="text-xs text-zinc-400">{inspectItem.deliveryMode}</span>
                <span className="font-mono text-lg font-semibold text-emerald-400 tabular-nums">
                  {formatIdr(inspectItem.priceIdr)}
                </span>
              </div>

              <div>
                <p className="text-xs font-semibold text-zinc-200 mb-2.5">
                  Rincian Fitur & Benefit
                </p>
                <ul className="space-y-2">
                  {inspectItem.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5 text-sm text-zinc-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setInspectItem(null)}
                  className="px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white rounded-lg border border-white/10 cursor-pointer"
                >
                  Tutup
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleAdd(inspectItem);
                    setInspectItem(null);
                  }}
                  className="px-5 py-2 text-sm font-semibold text-[#04150E] bg-emerald-500 hover:bg-emerald-400 rounded-lg cursor-pointer"
                >
                  Tambah ke Keranjang
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
