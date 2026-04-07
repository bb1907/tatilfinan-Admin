import React from 'react';
import { 
  Bell, 
  CheckCircle2, 
  AlertCircle, 
  Info, 
  Clock, 
  MoreVertical,
  Search,
  Filter
} from 'lucide-react';
import { cn } from '../lib/utils';

export const Notifications: React.FC = () => {
  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Bildirimler</h2>
          <p className="text-slate-500 mt-1 font-medium">Sistem uyarıları, kullanıcı hareketleri ve finansal güncellemeler.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-slate-100 text-slate-900 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-slate-200 transition-colors">
            Tümünü Okundu İşaretle
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Bildirimlerde ara..."
              className="w-full bg-slate-50 border-none rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-cyan-500/20 transition-all"
            />
          </div>
          <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-all">
            <Filter className="w-5 h-5" />
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {[
            { title: 'Yeni Kredi Başvurusu', message: 'Caner Demir tarafından ₺45.000 tutarında yeni bir kredi başvurusu yapıldı.', time: '2 dakika önce', type: 'info', icon: Info, color: 'text-cyan-600 bg-cyan-50' },
            { title: 'Hedef Tamamlandı!', message: 'Melis Aksoy "Bali Keşif Turu" hedefine ulaştı. Rezervasyon süreci başlatılabilir.', time: '14 dakika önce', type: 'success', icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
            { title: 'Sistem Uyarısı', message: 'QNB Finansbank API entegrasyonunda kısa süreli bir gecikme yaşanıyor.', time: '1 saat önce', type: 'warning', icon: AlertCircle, color: 'text-amber-600 bg-amber-50' },
            { title: 'Yeni Grup Kaydı', message: '"Yaz Tatili 2024" grubu 5 yeni üye ile oluşturuldu.', time: '3 saat önce', type: 'info', icon: Users, color: 'text-cyan-600 bg-cyan-50' },
            { title: 'Ödeme Hatası', message: '#TF-98415 nolu işlemde banka kaynaklı bir hata oluştu.', time: '5 saat önce', type: 'error', icon: AlertCircle, color: 'text-rose-600 bg-rose-50' },
          ].map((notif, i) => (
            <div key={i} className="p-6 hover:bg-slate-50 transition-colors flex gap-4 group">
              <div className={cn("p-3 rounded-2xl h-fit", notif.color)}>
                <notif.icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-slate-900">{notif.title}</h4>
                  <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {notif.time}
                  </span>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">{notif.message}</p>
                <div className="mt-4 flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="text-xs font-bold text-cyan-600 hover:underline">Detayı Gör</button>
                  <button className="text-xs font-bold text-slate-400 hover:text-slate-600">Arşivle</button>
                </div>
              </div>
              <button className="text-slate-300 hover:text-slate-600">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>
        <div className="p-6 bg-slate-50 text-center">
          <button className="text-sm font-bold text-slate-500 hover:text-cyan-600 transition-colors">Daha Fazla Yükle</button>
        </div>
      </div>
    </div>
  );
};

import { Users } from 'lucide-react';
