import React from 'react';
import { 
  CalendarDays, 
  Search, 
  Filter, 
  MoreVertical, 
  MapPin, 
  Clock, 
  CreditCard,
  ChevronLeft,
  ChevronRight,
  Download,
  Plus
} from 'lucide-react';
import { cn } from '../lib/utils';

export const Bookings: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Rezervasyonlar</h2>
          <p className="text-slate-500 mt-1 font-medium">Tüm uçuş, otel ve tur rezervasyonlarını buradan yönetin.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-slate-100 text-slate-900 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-slate-200 transition-colors">
            <Download className="w-4 h-4" />
            Dışa Aktar
          </button>
          <button className="bg-cyan-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-600/20 hover:opacity-90 transition-all">
            <Plus className="w-4 h-4" />
            Yeni Rezervasyon
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Aktif Rezervasyonlar', value: '1,248', color: 'text-cyan-600' },
          { label: 'Bekleyen Onaylar', value: '42', color: 'text-amber-600' },
          { label: 'Bugünkü Girişler', value: '156', color: 'text-emerald-600' },
          { label: 'İptal Talepleri', value: '8', color: 'text-rose-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <p className="text-slate-500 font-medium text-sm">{stat.label}</p>
            <h3 className={cn("text-3xl font-bold mt-2", stat.color)}>{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100">
        <div className="p-6 border-b border-slate-100 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Rezervasyon ID, isim veya destinasyon ara..."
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
              <th className="px-8 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold">Rezervasyon / ID</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold">Kullanıcı</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold">Destinasyon</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold">Tarih</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold">Tutar</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold text-center">Durum</th>
              <th className="px-8 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold text-right">İşlem</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              { id: '#BK-10245', service: 'Bali Keşif Turu', user: 'Caner Demir', location: 'Bali, Endonezya', date: '12-20 May 2024', amount: '₺42.500', status: 'Onaylandı', statusColor: 'bg-emerald-100 text-emerald-700' },
              { id: '#BK-10244', service: 'Paris Romantik Kaçamak', user: 'Selin Koç', location: 'Paris, Fransa', date: '05-08 Haz 2024', amount: '₺18.500', status: 'Beklemede', statusColor: 'bg-amber-100 text-amber-700' },
              { id: '#BK-10243', service: 'Alpler Kayak Tatili', user: 'Murat Yıldız', location: 'Zermatt, İsviçre', date: '15-22 Ara 2024', amount: '₺55.000', status: 'Onaylandı', statusColor: 'bg-emerald-100 text-emerald-700' },
              { id: '#BK-10242', service: 'Bodrum Yaz Güneşi', user: 'Elif Aksoy', location: 'Muğla, Türkiye', date: '01-10 Tem 2024', amount: '₺28.900', status: 'İptal Edildi', statusColor: 'bg-rose-100 text-rose-700' },
            ].map((booking, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-8 py-5">
                  <p className="font-bold text-slate-900">{booking.service}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{booking.id}</p>
                </td>
                <td className="px-6 py-5">
                  <p className="text-sm font-bold text-slate-700">{booking.user}</p>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-slate-500">
                    <MapPin className="w-3 h-3" />
                    <span className="text-sm font-medium">{booking.location}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-2 text-slate-500">
                    <Clock className="w-3 h-3" />
                    <span className="text-sm font-medium">{booking.date}</span>
                  </div>
                </td>
                <td className="px-6 py-5 font-bold text-sm text-slate-900">{booking.amount}</td>
                <td className="px-6 py-5 text-center">
                  <span className={cn("px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-wider", booking.statusColor)}>
                    {booking.status}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <button className="text-slate-400 hover:text-slate-600 transition-colors">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
          <p className="text-sm text-slate-400 font-bold">1,248 kayıttan 1-4 arası gösteriliyor</p>
          <div className="flex gap-2">
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 disabled:opacity-50" disabled>
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-cyan-600 text-white font-bold">1</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-slate-200 font-bold text-slate-600">2</button>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-slate-200">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
