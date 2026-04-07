import React from 'react';
import { 
  UserPlus, 
  Users, 
  TrendingUp, 
  Gift, 
  MoreVertical, 
  ArrowRight,
  Search,
  Filter,
  Share2,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';

export const Referrals: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Grup ve Referans Yönetimi</h2>
          <p className="text-slate-500 mt-1 font-medium">Viral büyüme metriklerini ve grup rezervasyonlarını takip edin.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-cyan-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-600/20 hover:opacity-90 transition-all">
            <Gift className="w-4 h-4" />
            Yeni Kampanya Tanımla
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Viral Katsayı', value: '1.24', trend: '+%15', icon: Zap, color: 'text-cyan-600' },
          { label: 'Referans Kayıtlar', value: '2,450', trend: '+120 bugün', icon: UserPlus, color: 'text-emerald-600' },
          { label: 'Aktif Gruplar', value: '412', trend: '32 yeni', icon: Users, color: 'text-amber-600' },
          { label: 'Dağıtılan Ödüller', value: '₺124K', trend: 'Bu ay', icon: Gift, color: 'text-rose-600' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={cn("p-2 rounded-xl bg-slate-50", stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">{stat.trend}</span>
            </div>
            <p className="text-slate-500 font-medium text-sm">{stat.label}</p>
            <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
          <h3 className="text-xl font-bold mb-6">En Aktif Referans Kanalları</h3>
          <div className="space-y-6">
            {[
              { name: 'Arkadaş Daveti', value: 65, color: 'bg-cyan-600' },
              { name: 'Sosyal Medya Paylaşımı', value: 22, color: 'bg-emerald-600' },
              { name: 'Grup Rezervasyon Linki', value: 13, color: 'bg-amber-600' },
            ].map((channel, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-sm font-bold">
                  <span>{channel.name}</span>
                  <span>%{channel.value}</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full", channel.color)} style={{ width: `${channel.value}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-cyan-400" />
              Grup Büyüme Analizi
            </h3>
            <p className="text-slate-400 text-sm mb-8 leading-relaxed">
              Grup rezervasyonları, bireysel rezervasyonlara göre %42 daha yüksek sadakat oranına sahip. Arkadaş katkısı özelliği, cüzdan bakiyelerinin %20 daha hızlı dolmasını sağlıyor.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Ort. Grup Boyutu</p>
                <p className="text-2xl font-bold">4.2 Kişi</p>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Dönüşüm Oranı</p>
                <p className="text-2xl font-bold">%18.4</p>
              </div>
            </div>
          </div>
          <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-cyan-500 rounded-full opacity-10 blur-3xl" />
        </div>
      </div>

      <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-xl font-bold">Son Grup Hareketleri</h3>
          <button className="text-cyan-600 text-sm font-bold hover:underline">Tümünü Gör</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-4">Grup Lideri</th>
                <th className="px-6 py-4">Grup İsmi</th>
                <th className="px-6 py-4 text-center">Üye Sayısı</th>
                <th className="px-6 py-4">Hedef</th>
                <th className="px-6 py-4">İlerleme</th>
                <th className="px-8 py-4 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { leader: 'Caner Demir', group: 'Yaz Tatili 2024', members: 5, target: 'Bali Turu', progress: 85 },
                { leader: 'Selin Koç', group: 'Kızlar Gecesi', members: 3, target: 'Paris Kaçamağı', progress: 42 },
                { leader: 'Murat Yıldız', group: 'Kayak Ekibi', members: 8, target: 'Alpler Tatili', progress: 15 },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold text-xs">
                        {row.leader.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="font-bold text-sm text-slate-900">{row.leader}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-sm font-medium text-slate-600">{row.group}</td>
                  <td className="px-6 py-5 text-center font-bold text-sm text-slate-900">{row.members}</td>
                  <td className="px-6 py-5 text-sm font-medium text-slate-500">{row.target}</td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-600 rounded-full" style={{ width: `${row.progress}%` }} />
                      </div>
                      <span className="text-xs font-bold text-slate-900">%{row.progress}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="text-slate-300 hover:text-slate-600 transition-colors">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
