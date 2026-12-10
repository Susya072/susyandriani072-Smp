import { useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import { ShopItem, formatIdr } from '../data/serverData';

export interface CartEntry {
  item: ShopItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: CartEntry[];
  minecraftNick: string;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

const PAYMENT_METHODS = ['QRIS (Semua E-Wallet)', 'DANA', 'GoPay', 'Transfer Bank'];

export function CartDrawer({
  isOpen,
  onClose,
  entries,
  minecraftNick,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderId: string;
    nick: string;
    total: number;
    method: string;
    itemCount: number;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = entries.reduce(
    (sum, entry) => sum + entry.item.priceIdr * entry.quantity,
    0
  );
  const totalQty = entries.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleCheckout = () => {
    if (entries.length === 0) return;
    const orderNumber = Math.floor(100000 + Math.random() * 900000);
    setConfirmedOrder({
      orderId: `SMP-${orderNumber}`,
      nick: minecraftNick.trim() || 'Pemain',
      total: subtotal,
      method: paymentMethod,
      itemCount: totalQty,
    });
    onClearCart();
  };

  const handleCloseDrawer = () => {
    setConfirmedOrder(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="w-full max-w-md bg-[#11141A] border-l border-white/10 h-full flex flex-col">
        <div className="px-6 py-4 border-b border-white/8 flex items-center justify-between">
          <div>
            <h2 id="cart-drawer-title" className="font-display text-lg font-bold text-white">
              Keranjang Belanja
            </h2>
            <p className="text-xs text-zinc-400">
              Akun Tujuan:{' '}
              <span className="font-mono text-emerald-400">
                {minecraftNick.trim() || 'Belum diisi'}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={handleCloseDrawer}
            aria-label="Tutup keranjang"
            className="p-2 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {confirmedOrder ? (
            <div className="py-6 space-y-5">
              <div className="flex items-center gap-3 text-emerald-400">
                <CheckCircle2 className="w-7 h-7 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-display text-lg font-bold text-white">
                    Pesanan Tercatat
                  </p>
                  <p className="text-xs text-zinc-400">
                    {confirmedOrder.orderId} · Siap diproses otomatis ke server
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#161A22] border border-white/8 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Username Minecraft</span>
                  <span className="font-mono text-white">{confirmedOrder.nick}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Jumlah Item</span>
                  <span className="font-mono text-white tabular-nums">
                    {confirmedOrder.itemCount} item
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Metode Bayar</span>
                  <span className="text-white">{confirmedOrder.method}</span>
                </div>
                <div className="pt-2.5 border-t border-white/8 flex justify-between font-semibold">
                  <span className="text-zinc-200">Total Tagihan</span>
                  <span className="font-mono text-emerald-400 tabular-nums">
                    {formatIdr(confirmedOrder.total)}
                  </span>
                </div>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed">
                Silakan selesaikan pembayaran melalui {confirmedOrder.method}. Jika membutuhkan
                verifikasi manual, tunjukkan kode <span className="font-mono text-zinc-200">{confirmedOrder.orderId}</span> kepada staf di Discord Susya072.
              </p>

              <button
                type="button"
                onClick={handleCloseDrawer}
                className="w-full py-2.5 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#04150E] text-sm font-semibold transition-colors cursor-pointer"
              >
                Kembali ke Toko
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="text-sm font-medium text-zinc-300">
                Keranjang belanja masih kosong.
              </p>
              <p className="text-xs text-zinc-500 max-w-xs mx-auto">
                Pilih paket Rank, Coin, atau Store Credits pada Platform Shop untuk mulai bertransaksi.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-[#161A22] border border-white/8 flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-zinc-400">{item.subtitle}</p>
                      <h3 className="font-display text-sm font-semibold text-white">
                        {item.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Hapus ${item.name}`}
                      className="p-1.5 rounded text-zinc-500 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center border border-white/10 rounded-lg bg-[#11141A]">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Kurangi jumlah ${item.name}`}
                        className="p-1.5 text-zinc-400 hover:text-white cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-3 text-xs font-mono text-white tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, 1)}
                        aria-label={`Tambah jumlah ${item.name}`}
                        className="p-1.5 text-zinc-400 hover:text-white cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="font-mono text-sm font-semibold text-emerald-400 tabular-nums">
                      {formatIdr(item.priceIdr * quantity)}
                    </span>
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-white/8">
                <label
                  htmlFor="payment-method-select"
                  className="block text-xs font-medium text-zinc-300 mb-2"
                >
                  Pilih Metode Pembayaran
                </label>
                <select
                  id="payment-method-select"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#161A22] border border-white/12 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                >
                  {PAYMENT_METHODS.map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {!confirmedOrder && entries.length > 0 && (
          <div className="p-6 border-t border-white/8 bg-[#0E1117] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-400">Subtotal ({totalQty} item)</span>
              <span className="font-mono text-lg font-bold text-white tabular-nums">
                {formatIdr(subtotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3 px-4 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#04150E] text-sm font-semibold transition-colors cursor-pointer"
            >
              Buat Pesanan Sekarang
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
