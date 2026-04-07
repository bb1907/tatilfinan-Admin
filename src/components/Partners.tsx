import React from 'react';
import { 
  Handshake, 
  Plus, 
  Globe, 
  ShieldCheck, 
  TrendingUp, 
  MoreVertical, 
  ExternalLink,
  Star,
  Search,
  Filter
} from 'lucide-react';
import { cn } from '../lib/utils';

export const Partners: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Partner Yönetimi</h2>
          <p className="text-slate-500 mt-1 font-medium">Otel zincirleri, havayolları ve yerel acentelerle olan iş birliklerinizi yönetin.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-cyan-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-600/20 hover:opacity-90 transition-all">
            <Plus className="w-4 h-4" />
            Yeni Partner Ekle
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Toplam Partner', value: '124', icon: Handshake, color: 'text-cyan-600' },
          { label: 'Aktif Entegrasyonlar', value: '98', icon: ShieldCheck, color: 'text-emerald-600' },
          { label: 'Ortalama Komisyon', value: '%12.4', icon: TrendingUp, color: 'text-amber-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={cn("p-3 rounded-2xl bg-slate-50", stat.color)}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-slate-500 font-medium text-sm">{stat.label}</p>
              <h3 className="text-2xl font-bold">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100">
        <div className="p-6 border-b border-slate-100 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Partner ismi, kategori veya bölge ara..."
              className="w-full bg-slate-50 border-none rounded-xl pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-cyan-500/20 transition-all"
            />
          </div>
          <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg transition-all">
            <Filter className="w-5 h-5" />
          </button>
        </div>
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-50 text-left border-b border-slate-100">
              <th className="px-8 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold">Partner</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold">Kategori</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold">Bölge</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold">Performans</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold text-center">Durum</th>
              <th className="px-8 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold text-right">İşlem</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              { name: 'Hilton Worldwide', category: 'Konaklama', region: 'Global', performance: 4.8, status: 'Aktif', statusColor: 'bg-emerald-100 text-emerald-700' },
              { name: 'Turkish Airlines', category: 'Ulaşım', region: 'Global', performance: 4.9, status: 'Aktif', statusColor: 'bg-emerald-100 text-emerald-700' },
              { name: 'Local Guide Bali', category: 'Tur/Aktivite', region: 'Endonezya', performance: 4.5, status: 'İncelemede', statusColor: 'bg-amber-100 text-amber-700' },
              { name: 'Rent-A-Car Plus', category: 'Araç Kiralama', region: 'Türkiye', performance: 3.8, status: 'Pasif', statusColor: 'bg-slate-100 text-slate-600' },
            ].map((partner, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">
                      <Handshake className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-slate-900">{partner.name}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="text-sm font-medium text-slate-600">{partner.category}</span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Globe className="w-3 h-3" />
                    <span className="text-sm font-medium">{partner.region}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-sm font-bold">{partner.performance}</span>
                  </div>
                </td>
                <td className="px-6 py-5 text-center">
                  <span className={cn("px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-wider", partner.statusColor)}>
                    {partner.status}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 text-slate-400 hover:text-cyan-600 transition-colors">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
