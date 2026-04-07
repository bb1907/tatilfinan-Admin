import React from 'react';
import { 
  Wallet, 
  TrendingUp, 
  Users, 
  CheckCircle, 
  Plus, 
  Download, 
  Palmtree, 
  Diamond, 
  Heart, 
  Filter, 
  SortAsc, 
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Compass
} from 'lucide-react';
import { cn } from '../lib/utils';

export const WalletManagement: React.FC = () => {
  return (
    <div className="space-y-12 max-w-7xl mx-auto">
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tighter text-on-surface font-headline">Cüzdan ve Biriktirme</h2>
            <p className="text-slate-500 mt-1 font-medium">Sistem genelindeki tüm tatil fonlarını ve tasarruf ilerlemelerini yönetin.</p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-2.5 bg-slate-100 text-slate-900 rounded-xl font-bold hover:bg-slate-200 transition-colors">
              Rapor İndir
            </button>
            <button className="px-6 py-2.5 bg-cyan-600 text-white rounded-xl font-bold shadow-lg shadow-cyan-600/20 hover:opacity-90 transition-all flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Yeni Kampanya
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Toplam Havuz', value: '₺4.280.450', trend: 'Geçen aya göre %12.4 artış', icon: Wallet, color: 'text-cyan-600', up: true },
            { label: 'Aktif Hedefler', value: '1,248', trend: 'Şu an biriktiren kullanıcı sayısı', icon: Compass, color: 'text-slate-600', up: null },
            { label: 'Arkadaş Katkıları', value: '₺842.100', trend: 'Toplam havuzun %20\'si', icon: Users, color: 'text-amber-600', up: true },
            { label: 'Tamamlanan Hedefler', value: '342', trend: 'Bu ay gerçekleşen tatiller', icon: CheckCircle, color: 'text-emerald-600', up: true },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group">
              <div className="relative z-10">
                <p className="text-sm font-bold text-slate-500 mb-1">{stat.label}</p>
                <h3 className="text-3xl font-black text-slate-900 font-headline">{stat.value}</h3>
                <p className={cn("text-xs mt-2 flex items-center gap-1 font-bold", stat.up ? "text-cyan-600" : "text-slate-400")}>
                  {stat.up && <TrendingUp className="w-3 h-3" />}
                  {stat.trend}
                </p>
              </div>
              <stat.icon className="absolute -right-4 -bottom-4 opacity-5 text-slate-900 w-24 h-24 group-hover:scale-110 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-50 rounded-[2rem] p-8 border border-slate-100">
          <h4 className="text-xl font-bold font-headline mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-600" />
            Kritik Milestone Takibi
          </h4>
          <div className="space-y-6">
            {[
              { title: 'Maldivler Balayı Paketi', user: 'can.ozkan@mail.com', target: '₺45,000', current: '₺36,900', progress: 82, status: 'Milestone Yakın', statusColor: 'text-amber-600 bg-amber-50', icon: Palmtree, iconColor: 'text-cyan-600 bg-cyan-50' },
              { title: 'Lüks Kapadokya Turu', user: 'elif.demir@mail.com', target: '₺12,500', current: '₺11,875', progress: 95, status: 'Yüksek İlerleme', statusColor: 'text-cyan-600 bg-cyan-50', icon: Diamond, iconColor: 'text-amber-600 bg-amber-50' },
            ].map((goal, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-4">
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", goal.iconColor)}>
                      <goal.icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{goal.title}</p>
                      <p className="text-xs text-slate-500 font-medium">Kullanıcı: {goal.user}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={cn("text-[10px] font-black px-2 py-1 rounded-full inline-block uppercase tracking-wider", goal.statusColor)}>{goal.status}</p>
                    <p className="text-xs text-slate-400 font-bold mt-1">Hedef: {goal.target}</p>
                  </div>
                </div>
                <div className="h-4 bg-slate-100 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-cyan-600 rounded-full transition-all duration-1000" style={{ width: `${goal.progress}%` }} />
                </div>
                <div className="flex justify-between text-xs font-bold text-slate-400">
                  <span>Biriken: {goal.current}</span>
                  <span>{goal.progress}% Tamamlandı</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-cyan-600 p-8 rounded-[2rem] text-white relative overflow-hidden flex flex-col justify-between shadow-xl shadow-cyan-600/20">
          <div className="relative z-10">
            <h4 className="text-2xl font-bold font-headline mb-4 tracking-tight">Finansal Sağlık Analizi</h4>
            <p className="text-cyan-100 opacity-90 mb-8 text-sm font-medium leading-relaxed">
              Cüzdan birikim hızları geçen yılın aynı dönemine göre %24 daha yüksek seyrediyor. Özellikle grup tasarruf modülü aktif olarak kullanılıyor.
            </p>
            <div className="space-y-4">
              {[
                { label: 'Ortalama Biriktirme Süresi', value: '5.4 Ay' },
                { label: 'En Popüler Destinasyon', value: 'Bodrum / Türkiye' },
                { label: 'Haftalık Mevduat Akışı', value: '₺124,500' },
              ].map((item, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
                  <p className="text-[10px] font-bold opacity-80 uppercase tracking-widest mb-1">{item.label}</p>
                  <p className="text-xl font-black">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-cyan-500 rounded-full opacity-20 blur-3xl" />
        </div>
      </section>

      <section className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h4 className="text-xl font-bold font-headline">Tasarruf Havuzu Detayları</h4>
            <p className="text-sm text-slate-500 font-medium">Aktif kullanıcı birikimlerinin ve arkadaş katkılarının listesi.</p>
          </div>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-400"><Filter className="w-5 h-5" /></button>
            <button className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-400"><SortAsc className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-4">Kullanıcı</th>
                <th className="px-8 py-4 text-right">Hedef Tutar</th>
                <th className="px-8 py-4 text-right">Mevcut Birikim</th>
                <th className="px-8 py-4 text-right">Arkadaş Katkısı</th>
                <th className="px-8 py-4 text-center">Durum</th>
                <th className="px-8 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: 'Melis Aksoy', goal: 'Bali Keşif Turu', target: '₺32,000', current: '₺24,500', friend: '₺4,200', progress: 76.5, status: 'Aktif', statusColor: 'bg-cyan-100 text-cyan-700' },
                { name: 'Murat Yıldız', goal: 'Alpler Kayak Tatili', target: '₺55,000', current: '₺12,100', friend: '₺0', progress: 22, status: 'Yeni', statusColor: 'bg-slate-100 text-slate-600' },
                { name: 'Selin Koç', goal: 'Paris Romantik Kaçamak', target: '₺18,500', current: '₺17,900', friend: '₺8,500', progress: 96.7, status: 'Kritik', statusColor: 'bg-amber-100 text-amber-700' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <img 
                        src={`https://i.pravatar.cc/100?img=${i + 30}`} 
                        className="w-10 h-10 rounded-full object-cover border border-slate-100"
                        alt={row.name}
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <p className="font-bold text-sm text-slate-900">{row.name}</p>
                        <p className="text-xs text-slate-500 font-medium">{row.goal}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right font-bold text-sm text-slate-900">{row.target}</td>
                  <td className="px-8 py-6 text-right">
                    <p className="font-black text-sm text-cyan-600">{row.current}</p>
                    <p className="text-[10px] text-slate-400 font-bold">{row.progress}%</p>
                  </td>
                  <td className="px-8 py-6 text-right text-sm font-bold text-slate-600">{row.friend}</td>
                  <td className="px-8 py-6 text-center">
                    <span className={cn("px-3 py-1 text-[10px] font-black rounded-full uppercase tracking-wider", row.statusColor)}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="text-slate-300 hover:text-cyan-600 transition-colors">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-6 bg-slate-50 border-t border-slate-100 flex justify-between items-center">
          <p className="text-sm text-slate-400 font-bold">1,248 kayıttan 1-3 gösteriliyor</p>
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
      </section>
    </div>
  );
};
