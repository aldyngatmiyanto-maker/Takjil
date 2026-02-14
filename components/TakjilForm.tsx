
import React, { useState, useRef } from 'react';
import { TakjilItem, CATEGORIES } from '../types';
import { generateAppetizingDescription } from '../services/geminiService';
import { Sparkles, Package, DollarSign, User, Phone, Tag, Loader2, Store, Camera, X, Image as ImageIcon } from 'lucide-react';

interface TakjilFormProps {
  onAdd: (item: TakjilItem) => void;
  onSuccess: () => void;
}

const TakjilForm: React.FC<TakjilFormProps> = ({ onAdd, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    stock: '',
    sellerName: '',
    sellerWhatsapp: '',
    category: CATEGORIES[0],
    description: ''
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.sellerWhatsapp) return;

    const newItem: TakjilItem = {
      id: Date.now().toString(),
      name: formData.name,
      price: Number(formData.price),
      stock: Number(formData.stock),
      sellerName: formData.sellerName,
      sellerWhatsapp: formData.sellerWhatsapp,
      category: formData.category,
      description: formData.description,
      imageUrl: imagePreview || `https://picsum.photos/seed/${formData.name}/400/300`,
      createdAt: Date.now()
    };

    onAdd(newItem);
    onSuccess();
  };

  const handleAIDescription = async () => {
    if (!formData.name) return;
    setLoading(true);
    const desc = await generateAppetizingDescription(formData.name);
    setFormData(prev => ({ ...prev, description: desc }));
    setLoading(false);
  };

  return (
    <div className="bg-white rounded-[32px] shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden max-w-2xl mx-auto animate-in slide-in-from-bottom-8 duration-500">
      <div className="ramadhan-gradient p-8 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Store className="w-7 h-7" />
            Buka Lapak Takjil
          </h2>
          <p className="opacity-80 text-sm mt-1">Isi detail dagangan Anda dengan lengkap.</p>
        </div>
        <div className="absolute -right-4 -bottom-4 opacity-20 transform rotate-12">
          <Store className="w-32 h-32" />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
        {/* Photo Upload Zone */}
        <div className="space-y-2">
          <label className="block text-sm font-bold text-slate-700 ml-1">Foto Takjil</label>
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`relative h-48 rounded-[24px] border-2 border-dashed transition-all cursor-pointer flex flex-col items-center justify-center overflow-hidden
              ${imagePreview ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 bg-slate-50 hover:bg-slate-100'}`}
          >
            {imagePreview ? (
              <>
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                <button 
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setImagePreview(null); }}
                  className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-full backdrop-blur-md"
                >
                  <X className="w-4 h-4" />
                </button>
              </>
            ) : (
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-2">
                  <Camera className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold text-slate-600">Ambil atau Pilih Foto</p>
                <p className="text-xs text-slate-400 mt-1">Format JPG, PNG (Maks 2MB)</p>
              </div>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              onChange={handleImageChange} 
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Nama Menu</label>
              <div className="relative group">
                <Package className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500" />
                <input
                  required
                  type="text"
                  placeholder="Es Buah Segar Bang Kumis"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all font-medium"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Harga (Rp)</label>
                <div className="relative group">
                  <DollarSign className="absolute left-3 top-3.5 w-4 h-4 text-slate-400 group-focus-within:text-emerald-500" />
                  <input
                    required
                    type="number"
                    placeholder="10000"
                    className="w-full pl-9 pr-3 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all font-medium"
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Stok Porsi</label>
                <input
                  required
                  type="number"
                  placeholder="25"
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all font-medium"
                  value={formData.stock}
                  onChange={e => setFormData({ ...formData, stock: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Kategori</label>
              <div className="relative group">
                <Tag className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500" />
                <select
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all appearance-none font-medium cursor-pointer"
                  value={formData.category}
                  onChange={e => setFormData({ ...formData, category: e.target.value })}
                >
                  {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Nama Anda/Toko</label>
              <div className="relative group">
                <User className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500" />
                <input
                  required
                  type="text"
                  placeholder="Lapak Mama Cantik"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all font-medium"
                  value={formData.sellerName}
                  onChange={e => setFormData({ ...formData, sellerName: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">WhatsApp Aktif</label>
              <div className="relative group">
                <Phone className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500" />
                <input
                  required
                  type="tel"
                  placeholder="628123456789"
                  className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all font-medium"
                  value={formData.sellerWhatsapp}
                  onChange={e => setFormData({ ...formData, sellerWhatsapp: e.target.value })}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2 ml-1">
                <label className="text-sm font-bold text-slate-700">Deskripsi Menu</label>
                <button
                  type="button"
                  onClick={handleAIDescription}
                  disabled={!formData.name || loading}
                  className="text-xs flex items-center gap-1.5 text-emerald-600 hover:text-emerald-700 font-bold disabled:opacity-50 transition-all bg-emerald-50 px-2 py-1 rounded-full"
                >
                  {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                  Generate AI
                </button>
              </div>
              <textarea
                placeholder="Jelaskan kelezatan takjil buatan Anda di sini..."
                rows={3}
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:bg-white outline-none transition-all resize-none font-medium"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-[20px] shadow-xl shadow-emerald-100 transition-all active:scale-[0.98] flex items-center justify-center gap-3 text-lg"
        >
          <ImageIcon className="w-5 h-5" />
          Pasang Iklan Sekarang
        </button>
      </form>
    </div>
  );
};

export default TakjilForm;
