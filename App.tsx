
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Marketplace from './components/Marketplace';
import TakjilForm from './components/TakjilForm';
import { TakjilItem, AppView } from './types';
import { ShoppingBag, Store, ArrowRight, Heart, Sparkles, Star, Utensils } from 'lucide-react';

const INITIAL_ITEMS: TakjilItem[] = [
  {
    id: '1',
    name: 'Es Pisang Ijo Segar',
    price: 15000,
    stock: 25,
    sellerName: 'Warung Bu Siti',
    sellerWhatsapp: '628123456789',
    category: 'Minuman Segar',
    description: 'Pisang raja pilihan dibalut adonan kenyal hijau pandan asli, disiram sirup DHT dan santan kental gurih.',
    imageUrl: 'https://images.unsplash.com/photo-1621236304198-651565bb4d4c?q=80&w=800&auto=format&fit=crop',
    createdAt: Date.now()
  },
  {
    id: '2',
    name: 'Kue Lapis Legit',
    price: 5000,
    stock: 50,
    sellerName: 'Dapur Mama',
    sellerWhatsapp: '628123456789',
    category: 'Kue Tradisional',
    description: 'Kue lapis dengan aroma rempah yang menggoda, tekstur sangat lembut dan manis yang legit.',
    imageUrl: 'https://images.unsplash.com/photo-1582234372483-404362d27195?q=80&w=800&auto=format&fit=crop',
    createdAt: Date.now()
  },
  {
    id: '3',
    name: 'Bakwan Sayur Krispi',
    price: 2000,
    stock: 100,
    sellerName: 'Gorengan Mas Agus',
    sellerWhatsapp: '62852000000',
    category: 'Gorengan',
    description: 'Gorengan panas krispi dengan bumbu rahasia, cocok untuk berbuka puasa.',
    imageUrl: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=800&auto=format&fit=crop',
    createdAt: Date.now()
  }
];

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [items, setItems] = useState<TakjilItem[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('moswaren_takjil_items');
    if (saved) {
      setItems(JSON.parse(saved));
    } else {
      setItems(INITIAL_ITEMS);
      localStorage.setItem('moswaren_takjil_items', JSON.stringify(INITIAL_ITEMS));
    }
  }, []);

  const handleAddItem = (newItem: TakjilItem) => {
    const updated = [newItem, ...items];
    setItems(updated);
    localStorage.setItem('moswaren_takjil_items', JSON.stringify(updated));
  };

  const renderView = () => {
    switch (activeView) {
      case 'home':
        return (
          <div className="space-y-10 pb-10 animate-in fade-in duration-700">
            {/* Hero Section - App Style */}
            <section className="relative overflow-hidden rounded-[40px] ramadhan-gradient text-white p-10 md:p-14 shadow-2xl shadow-emerald-200">
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -translate-y-32 translate-x-32 blur-[100px]" />
              <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-300/20 rounded-full blur-[100px]" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <span className="px-4 py-1.5 bg-white/20 backdrop-blur-xl border border-white/30 rounded-full text-[10px] font-black tracking-widest uppercase">
                    RAMADHAN KAREEM 🌙
                  </span>
                  <div className="flex gap-1">
                    {[1,2,3].map(i => <Star key={i} className="w-3 h-3 text-yellow-300 fill-current" />)}
                  </div>
                </div>

                <h2 className="text-4xl md:text-6xl font-black leading-[1.1] mb-6">
                  Nikmati Takjil <br/>
                  <span className="text-emerald-200">Khas Moswaren.</span>
                </h2>
                
                <p className="text-emerald-50/70 mb-10 text-lg md:text-xl font-medium max-w-md leading-relaxed">
                  Pasar Takjil Moswaren adalah tempat semua warga bisa berjualan dan jajan menu buka puasa dengan mudah.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setActiveView('buy')}
                    className="bg-white text-emerald-900 px-10 py-4 rounded-[24px] font-black shadow-2xl shadow-emerald-900/20 hover:scale-105 transition-all flex items-center gap-3 active:scale-95"
                  >
                    Mulai Jajan <ArrowRight className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => setActiveView('sell')}
                    className="bg-white/10 backdrop-blur-xl border-2 border-white/20 text-white px-10 py-4 rounded-[24px] font-black hover:bg-white/20 transition-all active:scale-95"
                  >
                    Buka Lapak
                  </button>
                </div>
              </div>
            </section>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Menu Tersedia', val: items.length, icon: <Utensils />, color: 'text-emerald-600 bg-emerald-50' },
                { label: 'Penjual Warga', val: new Set(items.map(i => i.sellerName)).size, icon: <Store />, color: 'text-blue-600 bg-blue-50' },
                { label: 'Tanpa Login', val: 'GRATIS', icon: <Heart />, color: 'text-red-600 bg-red-50' },
                { label: 'Order Kilat', val: 'WA', icon: <Sparkles />, color: 'text-amber-600 bg-amber-50' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-5 rounded-[28px] border border-slate-50 shadow-sm flex flex-col items-center text-center transition-transform hover:-translate-y-1">
                  <div className={`${item.color} p-3 rounded-2xl mb-3`}>
                    {React.cloneElement(item.icon as React.ReactElement, { className: 'w-6 h-6' })}
                  </div>
                  <span className="text-xl font-black text-slate-800">{item.val}</span>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Main Feature: Buyable Items on Home */}
            <section className="space-y-6">
              <div className="flex items-center justify-between px-2">
                <div>
                  <h3 className="text-2xl font-black text-slate-800">Menu Pilihan Hari Ini</h3>
                  <p className="text-slate-400 text-sm font-medium">Segera pesan sebelum kehabisan!</p>
                </div>
                <button 
                  onClick={() => setActiveView('buy')}
                  className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-2 rounded-full text-sm font-bold hover:bg-emerald-100 transition-colors"
                >
                  Lihat Semua <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              
              {/* Using the Marketplace component's grid logic directly for a consistent "buyable" experience */}
              <Marketplace items={items.slice(0, 4)} />
            </section>

            {/* Seller Call to Action */}
            <section className="bg-slate-900 rounded-[40px] p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative shadow-2xl">
              <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="grid grid-cols-12 gap-4">
                  {Array.from({length: 48}).map((_,i) => <div key={i} className="w-2 h-2 bg-white rounded-full" />)}
                </div>
              </div>
              
              <div className="relative z-10 text-center md:text-left max-w-md">
                <h3 className="text-3xl font-black mb-4">Ayo Jualan Takjil!</h3>
                <p className="text-slate-400 text-lg mb-8 font-medium">
                  Siapa saja bisa jualan. Upload foto menu andalanmu sekarang dan dapatkan pembeli dari seluruh Moswaren.
                </p>
                <button 
                  onClick={() => setActiveView('sell')}
                  className="bg-emerald-500 hover:bg-emerald-400 text-white px-10 py-4 rounded-[24px] font-black transition-all shadow-xl shadow-emerald-500/20 active:scale-95"
                >
                  Upload Menu Saya
                </button>
              </div>

              <div className="relative z-10 bg-gradient-to-br from-emerald-500 to-green-600 p-8 rounded-[32px] transform rotate-3 shadow-2xl hidden md:block">
                 <Store className="w-20 h-20 text-white" />
              </div>
            </section>

            <footer className="text-center py-10 opacity-40">
              <p className="text-sm font-bold tracking-widest uppercase">RAMADHAN KAREEM &bull; Moswaren Takjil &copy; 2024</p>
            </footer>
          </div>
        );
      case 'buy':
        return <Marketplace items={items} />;
      case 'sell':
        return <TakjilForm onAdd={handleAddItem} onSuccess={() => setActiveView('buy')} />;
      default:
        return null;
    }
  };

  return (
    <Layout activeView={activeView} onViewChange={setActiveView}>
      {renderView()}
    </Layout>
  );
};

export default App;
