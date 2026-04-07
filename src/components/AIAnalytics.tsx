import React from 'react';
import { 
  BrainCircuit, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Calendar, 
  Zap, 
  Target, 
  Sparkles, 
  ArrowUpRight, 
  Download, 
  Filter, 
  MoreVertical,
  ChevronRight,
  Search,
  CheckCircle2
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { cn } from '../lib/utils';

const projectionData = [
  { name: 'Oca', value: 4500 },
  { name: 'Şub', value: 5200 },
  { name: 'Mar', value: 4800 },
  { name: 'Nis', value: 6100 },
  { name: 'May', value: 7500 },
  { name: 'Haz', value: 8900 },
];

export const AIAnalytics: React.FC = () => {
  return (
    <div className="space-y-12 max-w-7xl mx-auto">
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tighter text-on-surface font-headline">Yapay Zeka Analitiği ve Tahminleme</h2>
            <p className="text-slate-500 mt-1 font-medium">Veri odaklı gelecek projeksiyonları ve kullanıcı davranış analizleri.</p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-2.5 bg-slate-100 text-slate-900 rounded-xl font-bold hover:bg-slate-200 transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Veriyi İndir
            </button>
            <button className="px-6 py-2.5 bg-cyan-600 text-white rounded-xl font-bold shadow-lg shadow-cyan-600/20 hover:opacity-90 transition-all flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Yeni Analiz Başlat
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Tahmini Satış Artışı', value: '%24.8', trend: 'Gelecek 3 ay için', icon: TrendingUp, color: 'text-cyan-600', up: true },
            { label: 'Kullanıcı Sadakat Skoru', value: '8.4/10', trend: 'Sektör ortalaması: 6.2', icon: Target, color: 'text-amber-600', up: true },
            { label: 'Churn Riski (Tahmini)', value: '%2.1', trend: 'Geçen aya göre -%0.4', icon: TrendingDown, color: 'text-emerald-600', up: false },
            { label: 'AI Karar Doğruluğu', value: '%96.2', trend: 'Son 1,200 işlemde', icon: BrainCircuit, color: 'text-slate-600', up: true },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group">
              <div className="relative z-10">
                <p className="text-sm font-bold text-slate-500 mb-1">{stat.label}</p>
                <h3 className="text-3xl font-black text-slate-900 font-headline">{stat.value}</h3>
                <p className={cn("text-xs mt-2 flex items-center gap-1 font-bold", stat.up ? "text-cyan-600" : "text-emerald-600")}>
                  {stat.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {stat.trend}
                </p>
              </div>
              <stat.icon className="absolute -right-4 -bottom-4 opacity-5 text-slate-900 w-24 h-24 group-hover:scale-110 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold font-headline">Gelecek Dönem Satış Projeksiyonu</h3>
              <p className="text-slate-500 text-sm font-medium">Yapay zeka tarafından tahmin edilen aylık rezervasyon hacmi.</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 bg-slate-100 rounded-lg text-xs font-bold text-slate-600">Aylık</button>
              <button className="px-3 py-1.5 hover:bg-slate-50 rounded-lg text-xs font-bold text-slate-400">Haftalık</button>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={projectionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }}
                  dy={10}
                />
                <YAxis hide />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar 
                  dataKey="value" 
                  radius={[6, 6, 0, 0]}
                  barSize={40}
                >
                  {projectionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === projectionData.length - 1 ? '#00647c' : '#cbd5e1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 p-4 bg-cyan-50 rounded-2xl border border-cyan-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-lg text-cyan-600 shadow-sm"><Zap className="w-4 h-4" /></div>
              <p className="text-sm font-bold text-slate-900">Haziran ayı için %12.4'lük bir talep artışı öngörülüyor.</p>
            </div>
            <button className="text-cyan-600 text-xs font-black uppercase tracking-widest hover:underline">Detaylı Analiz</button>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 p-8 rounded-[2rem] text-white relative overflow-hidden flex flex-col justify-between shadow-xl">
            <div className="relative z-10">
              <h4 className="text-xl font-bold font-headline mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                Optimal Tarih Önerisi
              </h4>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                Bali destinasyonu için en yüksek karlılık ve doluluk oranı <strong className="text-white">15-22 Mayıs</strong> tarihleri arasında öngörülüyor.
              </p>
              <div className="space-y-4">
                {[
                  { label: 'Tahmini Doluluk', value: '%94' },
                  { label: 'Fiyat Optimizasyonu', value: '+%18' },
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/10">
                    <span className="text-xs font-bold text-slate-400">{item.label}</span>
                    <span className="text-sm font-black text-cyan-400">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <button className="mt-8 w-full py-3 bg-cyan-500 text-slate-900 font-black rounded-xl hover:bg-cyan-400 transition-all active:scale-95 text-xs uppercase tracking-widest">Kampanyayı Başlat</button>
          </div>

          <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
            <h4 className="text-lg font-bold font-headline mb-6">En Çok İlgi Gören Paketler</h4>
            <div className="space-y-4">
              {[
                { name: 'Maldivler Balayı', value: 84, color: 'bg-cyan-600' },
                { name: 'Kapadokya Turu', value: 62, color: 'bg-amber-600' },
                { name: 'Bali Macera', value: 45, color: 'bg-slate-600' },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold">
                    <span>{item.name}</span>
                    <span className="text-slate-900">{item.value}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={cn("h-full rounded-full", item.color)} style={{ width: `${item.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <section className="bg-white rounded-[2rem] border border-slate-100 overflow-hidden shadow-sm">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <div>
            <h4 className="text-xl font-bold font-headline">Detaylı Satış Trendleri</h4>
            <p className="text-sm text-slate-500 font-medium">Yapay zeka tarafından işlenen geçmiş ve gelecek verilerin karşılaştırması.</p>
          </div>
          <div className="flex gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input type="text" placeholder="Filtrele..." className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-cyan-500/20" />
            </div>
            <button className="p-2 hover:bg-slate-50 rounded-lg transition-colors text-slate-400"><Filter className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <th className="px-8 py-4">Destinasyon</th>
                <th className="px-8 py-4 text-right">Geçen Yıl (Aynı Ay)</th>
                <th className="px-8 py-4 text-right">Bu Yıl (Gerçekleşen)</th>
                <th className="px-8 py-4 text-right">Gelecek Ay (Tahmini)</th>
                <th className="px-8 py-4 text-center">Trend Skoru</th>
                <th className="px-8 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: 'Bali, Endonezya', lastYear: '₺1.2M', current: '₺1.8M', forecast: '₺2.4M', trend: 92, status: 'Yükselişte', statusColor: 'text-emerald-600' },
                { name: 'Bodrum, Türkiye', lastYear: '₺4.5M', current: '₺4.2M', forecast: '₺5.8M', trend: 78, status: 'Stabil', statusColor: 'text-slate-500' },
                { name: 'Paris, Fransa', lastYear: '₺2.1M', current: '₺2.8M', forecast: '₺3.1M', trend: 85, status: 'Yükselişte', statusColor: 'text-emerald-600' },
                { name: 'Alpler, İsviçre', lastYear: '₺3.4M', current: '₺2.1M', forecast: '₺1.8M', trend: 42, status: 'Düşüşte', statusColor: 'text-rose-600' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400">
                        <Calendar className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-sm text-slate-900">{row.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right font-medium text-sm text-slate-500">{row.lastYear}</td>
                  <td className="px-8 py-6 text-right font-bold text-sm text-slate-900">{row.current}</td>
                  <td className="px-8 py-6 text-right font-black text-sm text-cyan-600">{row.forecast}</td>
                  <td className="px-8 py-6 text-center">
                    <div className="flex flex-col items-center gap-1">
                      <span className={cn("text-xs font-black", row.statusColor)}>{row.trend}%</span>
                      <div className="w-16 h-1 bg-slate-100 rounded-full overflow-hidden">
                        <div className={cn("h-full rounded-full", row.trend > 80 ? 'bg-emerald-500' : row.trend > 50 ? 'bg-amber-500' : 'bg-rose-500')} style={{ width: `${row.trend}%` }} />
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-300 hover:text-slate-600">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="bg-cyan-900 p-10 rounded-[3rem] text-white flex flex-col md:flex-row items-center gap-10 relative overflow-hidden">
        <div className="relative z-10 flex-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-cyan-500 rounded-2xl text-slate-900 shadow-lg shadow-cyan-500/20"><BrainCircuit className="w-6 h-6" /></div>
            <h4 className="text-2xl font-bold font-headline">AI Vision Özet Raporu</h4>
          </div>
          <p className="text-cyan-100/80 text-lg leading-relaxed mb-8">
            Platform verileri, kullanıcıların tatil biriktirme alışkanlıklarının %18 oranında "erken planlama" modeline kaydığını gösteriyor. Bu durum, nakit akışı stabilitesini artırırken, banka kredisi kullanımını %12 oranında azaltabilir.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full border border-white/10 text-sm font-bold">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              Düşük Churn Riski
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full border border-white/10 text-sm font-bold">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              Yüksek Grup Rezervasyon Potansiyeli
            </div>
          </div>
        </div>
        <div className="relative z-10 w-full md:w-1/3 aspect-square bg-gradient-to-br from-cyan-500 to-cyan-700 rounded-[2rem] p-8 flex flex-col justify-between shadow-2xl">
          <div className="flex justify-between items-start">
            <Sparkles className="w-10 h-10 text-white/40" />
            <span className="text-[10px] font-black uppercase tracking-widest bg-white/20 px-2 py-1 rounded">Live AI</span>
          </div>
          <div>
            <p className="text-4xl font-black mb-2">94.2</p>
            <p className="text-xs font-bold opacity-60 uppercase tracking-widest">Sistem Verimlilik Skoru</p>
          </div>
          <button className="w-full py-4 bg-white text-cyan-900 font-black rounded-2xl hover:bg-cyan-50 transition-all active:scale-95 shadow-lg">Tam Analizi Başlat</button>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full bg-cyan-800/30 skew-x-12 translate-x-1/4" />
      </div>
    </div>
  );
};
