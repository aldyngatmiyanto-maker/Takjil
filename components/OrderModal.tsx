
import React, { useState } from 'react';
import { TakjilItem, Order } from '../types';
import { X, Phone, User, MessageSquare, ShoppingCart } from 'lucide-react';

interface OrderModalProps {
  item: TakjilItem;
  isOpen: boolean;
  onClose: () => void;
}

const OrderModal: React.FC<OrderModalProps> = ({ item, isOpen, onClose }) => {
  const [order, setOrder] = useState<Order>({
    buyerName: '',
    buyerWhatsapp: '',
    quantity: 1,
    notes: ''
  });

  if (!isOpen) return null;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Formatting WhatsApp Message
    const message = `Halo ${item.sellerName}, saya ingin memesan takjil dari Pasar Takjil Moswaren:
    
*Menu:* ${item.name}
*Jumlah:* ${order.quantity} porsi
*Total:* Rp ${(item.price * order.quantity).toLocaleString()}
*Pemesan:* ${order.buyerName}
*Catatan:* ${order.notes || '-'}

Terima kasih!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${item.sellerWhatsapp.replace(/\D/g, '')}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <button 
          onClick={onClose}
          className="absolute right-4 top-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
        >
          <X className="w-5 h-5 text-slate-500" />
        </button>

        <div className="p-6">
          <div className="flex items-center gap-4 mb-6">
            <img src={item.imageUrl} alt={item.name} className="w-16 h-16 rounded-xl object-cover" />
            <div>
              <h3 className="font-bold text-lg text-slate-800">{item.name}</h3>
              <p className="text-emerald-600 font-semibold">Rp {item.price.toLocaleString()}</p>
            </div>
          </div>

          <form onSubmit={handlePlaceOrder} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Nama Anda</label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                <input
                  required
                  type="text"
                  placeholder="Nama Lengkap"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={order.buyerName}
                  onChange={e => setOrder({ ...order, buyerName: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">WhatsApp Anda</label>
              <div className="relative">
                <Phone className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                <input
                  required
                  type="tel"
                  placeholder="08xxxxxxxxxx"
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={order.buyerWhatsapp}
                  onChange={e => setOrder({ ...order, buyerWhatsapp: e.target.value })}
                />
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Jumlah</label>
                <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
                  <button 
                    type="button"
                    className="p-2.5 bg-slate-50 hover:bg-slate-100 disabled:opacity-50"
                    onClick={() => setOrder(prev => ({ ...prev, quantity: Math.max(1, prev.quantity - 1) }))}
                    disabled={order.quantity <= 1}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    readOnly
                    className="w-full text-center bg-white font-bold text-slate-800"
                    value={order.quantity}
                  />
                  <button 
                    type="button"
                    className="p-2.5 bg-slate-50 hover:bg-slate-100 disabled:opacity-50"
                    onClick={() => setOrder(prev => ({ ...prev, quantity: Math.min(item.stock, prev.quantity + 1) }))}
                    disabled={order.quantity >= item.stock}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-end">
                <span className="text-xs text-slate-500 mb-1">Total Bayar</span>
                <span className="text-xl font-bold text-slate-800">Rp {(item.price * order.quantity).toLocaleString()}</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Catatan Tambahan</label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-2.5 w-5 h-5 text-slate-400" />
                <textarea
                  placeholder="Tidak pakai es, minta plastik double, dll..."
                  className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
                  rows={2}
                  value={order.notes}
                  onChange={e => setOrder({ ...order, notes: e.target.value })}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-95"
            >
              <ShoppingCart className="w-5 h-5" />
              Pesan via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default OrderModal;
