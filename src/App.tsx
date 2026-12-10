/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ModesSection } from './components/ModesSection';
import { ShopSection } from './components/ShopSection';
import { VoteSection } from './components/VoteSection';
import { StaffCommunitySection } from './components/StaffCommunitySection';
import { Footer } from './components/Footer';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { ConnectModal } from './components/ConnectModal';
import { ShopItem } from './data/serverData';

export default function App() {
  const [minecraftNick, setMinecraftNick] = useState('');
  const [cartEntries, setCartEntries] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isConnectOpen, setIsConnectOpen] = useState(false);

  const totalCartCount = cartEntries.reduce((sum, entry) => sum + entry.quantity, 0);

  const handleAddToCart = (item: ShopItem) => {
    setCartEntries((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCartEntries((prev) =>
      prev
        .map((e) =>
          e.item.id === itemId ? { ...e, quantity: e.quantity + delta } : e
        )
        .filter((e) => e.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartEntries((prev) => prev.filter((e) => e.item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartEntries([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0D10] text-zinc-100">
      <Navbar onOpenConnect={() => setIsConnectOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenConnect={() => setIsConnectOpen(true)} />
        <ModesSection />
        <ShopSection
          minecraftNick={minecraftNick}
          onChangeNick={setMinecraftNick}
          cartCount={totalCartCount}
          onAddToCart={handleAddToCart}
          onOpenCart={() => setIsCartOpen(true)}
        />
        <VoteSection
          minecraftNick={minecraftNick}
          onChangeNick={setMinecraftNick}
        />
        <StaffCommunitySection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        entries={cartEntries}
        minecraftNick={minecraftNick}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <ConnectModal
        isOpen={isConnectOpen}
        onClose={() => setIsConnectOpen(false)}
      />
    </div>
  );
}
