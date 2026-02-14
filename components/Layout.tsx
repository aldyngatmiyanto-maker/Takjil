
import React from 'react';
import { ShoppingBag, Store, Home, UtensilsCrossed } from 'lucide-react';
import { AppView } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: AppView;
  onViewChange: (view: AppView) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange }) => {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => onViewChange('home')}
          >
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <UtensilsCrossed className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-emerald-700 to-green-600 bg-clip-text text-transparent">
              MOSWAREN TAKJIL
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => onViewChange('home')}
              className={`text-sm font-medium transition-colors ${activeView === 'home' ? 'text-emerald-600' : 'text-slate-500 hover:text-emerald-600'}`}
            >
              Beranda
            </button>
            <button 
              onClick={() => onViewChange('buy')}
              className={`text-sm font-medium transition-colors ${activeView === 'buy' ? 'text-emerald-600' : 'text-slate-500 hover:text-emerald-600'}`}
            >
              Cari Takjil
            </button>
            <button 
              onClick={() => onViewChange('sell')}
              className={`text-sm font-medium transition-colors ${activeView === 'sell' ? 'text-emerald-600' : 'text-slate-500 hover:text-emerald-600'}`}
            >
              Mulai Jualan
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-4xl mx-auto w-full px-4 py-6 mb-20 md:mb-0">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-slate-200 px-6 py-3 flex justify-between items-center z-50">
        <button 
          onClick={() => onViewChange('home')}
          className={`flex flex-col items-center gap-1 ${activeView === 'home' ? 'text-emerald-600' : 'text-slate-400'}`}
        >
          <Home className="w-6 h-6" />
          <span className="text-[10px] font-medium">Home</span>
        </button>
        <button 
          onClick={() => onViewChange('buy')}
          className={`flex flex-col items-center gap-1 ${activeView === 'buy' ? 'text-emerald-600' : 'text-slate-400'}`}
        >
          <ShoppingBag className="w-6 h-6" />
          <span className="text-[10px] font-medium">Beli</span>
        </button>
        <button 
          onClick={() => onViewChange('sell')}
          className={`flex flex-col items-center gap-1 ${activeView === 'sell' ? 'text-emerald-600' : 'text-slate-400'}`}
        >
          <Store className="w-6 h-6" />
          <span className="text-[10px] font-medium">Jual</span>
        </button>
      </div>
    </div>
  );
};

export default Layout;
