
import React, { useState } from 'react';
import { TakjilItem, CATEGORIES } from '../types';
import { Search, Store, ShoppingBasket } from 'lucide-react';
import OrderModal from './OrderModal';

interface MarketplaceProps {
  items: TakjilItem[];
}

const Marketplace: React.FC<MarketplaceProps> = ({ items }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [selectedItem, setSelectedItem] = useState<TakjilItem | null>(null);

  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.sellerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Search & Filter - Only show if not on home view summary */}
      {items.length > 4 && (
        <div className="sticky top-16 z-40 bg-slate-50/95 backdrop-blur-lg py-4 -mx-4 px-4 space-y-4">
          <div className="relative group">
            <Search className="absolute left-5 top-4 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
            <input
              type="text"
              placeholder="Cari menu buka puasa favoritmu..."
              className="w-full pl-14 pr-6 py-4 bg-white border border-slate-200 rounded-[24px] shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all font-medium text-slate-800"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3 overflow-x-auto pb-2 no-scrollbar scroll-smooth">
            <button
              onClick={() => setSelectedCategory('Semua')}
              className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                selectedCategory === 'Semua' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' 
                : 'bg-white text-slate-500 border border-slate-200 hover:border-emerald-300'
              }`}
            >
              Semua
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' 
                  : 'bg-white text-slate-500 border border-slate-200 hover:border-emerald-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Grid - Premium App Feel */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {filteredItems.map(item => (
            <div 
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="bg-white rounded-[28px] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden flex flex-col cursor-pointer active:scale-[0.98]"
            >
              <div className="relative aspect-video overflow-hidden">
                <img 
                  src={item.imageUrl} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <span className="px-3 py-1.5 bg-white/90 backdrop-blur-md rounded-full text-[10px] font-extrabold text-emerald-700 shadow-sm uppercase tracking-widest">
                    {item.category}
                  </span>
                </div>
                {item.stock < 10 && (
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1.5 bg-red-500/90 backdrop-blur-md text-white rounded-full text-[10px] font-black uppercase tracking-widest animate-pulse shadow-lg">
                      Sisa {item.stock} Porsi
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5 flex-grow flex flex-col">
                <div className="flex justify-between items-start mb-2 gap-2">
                  <h3 className="font-extrabold text-slate-800 text-lg leading-tight group-hover:text-emerald-700 transition-colors">
                    {item.name}
                  </h3>
                  <div className="text-right shrink-0">
                    <span className="block text-emerald-600 font-black text-lg">Rp {item.price.toLocaleString()}</span>
                  </div>
                </div>

                <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-grow font-medium leading-relaxed">
                  {item.description || 'Kelezatan takjil khas Moswaren yang siap menemani momen buka puasa Anda.'}
                </p>

                <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
                      <Store className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">Penjual</p>
                      <p className="font-bold text-slate-700 text-sm">{item.sellerName}</p>
                    </div>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-white transition-all group-hover:bg-emerald-600">
                    <ShoppingBasket className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-24 bg-white rounded-[40px] border-2 border-dashed border-slate-100">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-50 mb-6">
            <Search className="w-10 h-10 text-slate-200" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-800">Ups, Menu Tidak Ketemu</h3>
          <p className="text-slate-400 text-sm mt-2 max-w-xs mx-auto">Coba cari dengan kata kunci lain atau pantau terus lapak warga.</p>
        </div>
      )}

      {selectedItem && (
        <OrderModal 
          item={selectedItem} 
          isOpen={!!selectedItem} 
          onClose={() => setSelectedItem(null)} 
        />
      )}
    </div>
  );
};

export default Marketplace;
