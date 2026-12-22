import React, { useState } from 'react';
import { TabType, TeaProduct } from './types';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { TeaCultureSection } from './components/TeaCultureSection';
import { FestivalsSection } from './components/FestivalsSection';
import { DigitalMap } from './components/DigitalMap';
import { TourBookingSection } from './components/TourBookingSection';
import { ReviewsAndPhotoGallery } from './components/ReviewsAndPhotoGallery';
import { AICulturalGuideModal } from './components/AICulturalGuideModal';
import { CartDrawer } from './components/CartDrawer';
import { GoogleSheetsSyncModal } from './components/GoogleSheetsSyncModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [aiGuideOpen, setAiGuideOpen] = useState<boolean>(false);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [googleSheetsOpen, setGoogleSheetsOpen] = useState<boolean>(false);

  // Cart state
  const [cartItems, setCartItems] = useState<{ product: TeaProduct; quantity: number }[]>([]);

  const handleAddToCart = (product: TeaProduct) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as { product: TeaProduct; quantity: number }[]
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900 selection:bg-emerald-500 selection:text-white">
      
      {/* Top Sticky Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenAiGuide={() => setAiGuideOpen(true)}
      />

      {/* Main Content Rendered according to active tab / scroll layout */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <HeroBanner setActiveTab={setActiveTab} onOpenAiGuide={() => setAiGuideOpen(true)} />
            <TeaCultureSection onAddToCart={handleAddToCart} setActiveTab={setActiveTab} />
            <FestivalsSection setActiveTab={setActiveTab} />
            <DigitalMap setActiveTab={setActiveTab} />
            <TourBookingSection />
            <ReviewsAndPhotoGallery />
          </>
        )}

        {activeTab === 'tea' && (
          <TeaCultureSection onAddToCart={handleAddToCart} setActiveTab={setActiveTab} />
        )}

        {activeTab === 'festivals' && (
          <FestivalsSection setActiveTab={setActiveTab} />
        )}

        {activeTab === 'map' && (
          <DigitalMap setActiveTab={setActiveTab} />
        )}

        {activeTab === 'tours' && (
          <TourBookingSection />
        )}

        {activeTab === 'gallery' && (
          <ReviewsAndPhotoGallery />
        )}
      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenAiGuide={() => setAiGuideOpen(true)}
        onOpenGoogleSheets={() => setGoogleSheetsOpen(true)}
      />

      {/* Modals & Drawers */}
      <AICulturalGuideModal
        isOpen={aiGuideOpen}
        onClose={() => setAiGuideOpen(false)}
      />

      <GoogleSheetsSyncModal
        isOpen={googleSheetsOpen}
        onClose={() => setGoogleSheetsOpen(false)}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
