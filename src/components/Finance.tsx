import React from 'react';
import { 
  Download, 
  Plus, 
  Wallet, 
  ShieldCheck, 
  TrendingUp, 
  Handshake,
  BrainCircuit,
  AlertTriangle,
  ArrowRight,
  Filter,
  MoreVertical,
  TrendingDown,
  CreditCard
} from 'lucide-react';
import { cn } from '../lib/utils';

export const Finance: React.FC = () => {
  return (
    <div className="space-y-12">
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-4xl font-extrabold text-on-surface tracking-tight mb-2">Finansman ve Krediler</h1>
            <p className="text-slate-500 max-w-2xl font-medium">Bankaların güncel performans verileri, kredi onay oranları ve başvuru süreçlerini bu panelden tek bir noktadan yönetebilirsiniz.</p>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-3 rounded-xl bg-slate-100 text-slate-900 font-bold hover:bg-slate-200 transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Rapor Al
            </button>
            <button className="px-6 py-3 rounded-xl bg-cyan-600 text-white font-bold hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg shadow-cyan-600/20">
              <Plus className="w-4 h-4" />
              Yeni Banka Entegrasyonu
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Toplam Kredi Hacmi', value: '₺14.280.000', trend: '+12.4%', icon: Wallet, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Ortalama Onay Oranı', value: '68.4%', trend: '+3.1%', icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: 'Dönüşüm Oranı', value: '42.1%', trend: '-0.8%', icon: TrendingUp, color: 'text-rose-600', bg: 'bg-rose-50' },
            { label: 'Aktif Banka Sayısı', value: '8 Banka', trend: 'Sabit', icon: Handshake, color: 'text-slate-500', bg: 'bg-slate-50' },
          ].map((metric, i) => (
            <div key={i} className="p-6 rounded-3xl bg-white shadow-sm border border-slate-100 flex flex-col justify-between group">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-cyan-50 text-cyan-600 rounded-2xl">
                  <metric.icon className="w-6 h-6" />
                </div>
                <span className={cn("text-xs font-bold px-2 py-1 rounded-full", metric.bg, metric.color)}>{metric.trend}</span>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-500 mb-1">{metric.label}</p>
                <h3 className="text-2xl font-extrabold text-slate-900">{metric.value}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 p-8 rounded-[2rem] bg-slate-50 border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold">Banka Bazlı Performans Analitiği</h2>
            <select className="bg-white border-none rounded-xl text-sm font-bold focus:ring-0 shadow-sm">
              <option>Son 30 Gün</option>
              <option>Son 90 Gün</option>
            </select>
          </div>
          <div className="space-y-8">
            {[
              { name: 'QNB Finansbank', rate: 74, color: 'bg-cyan-600', logo: 'QNB', logoBg: 'bg-blue-600' },
              { name: 'Garanti BBVA', rate: 62, color: 'bg-emerald-600', logo: 'BBVA', logoBg: 'bg-emerald-600' },
              { name: 'Türkiye İş Bankası', rate: 58, color: 'bg-amber-600', logo: 'İŞ', logoBg: 'bg-rose-600' },
            ].map((bank, i) => (
              <div key={i} className="relative">
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-3">
                    <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-white text-[10px] font-bold", bank.logoBg)}>
                      {bank.logo}
                    </div>
                    <span className="font-bold text-slate-900">{bank.name}</span>
                  </div>
                  <span className="text-sm font-black">{bank.rate}% Onay</span>
                </div>
                <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full transition-all duration-1000", bank.color)} style={{ width: `${bank.rate}%` }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 h-24 w-full flex items-end gap-1 px-2 opacity-20">
            {[40, 60, 45, 80, 55, 70, 95, 85, 60, 40, 50, 75].map((h, i) => (
              <div key={i} className="w-full bg-cyan-600 rounded-t-lg" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] bg-slate-900 text-white p-8 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-cyan-500 rounded-full opacity-20 blur-3xl" />
          <div>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <BrainCircuit className="w-6 h-6 text-cyan-400" />
              AI İçgörüler
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="p-2 bg-white/10 rounded-lg h-fit"><BrainCircuit className="w-4 h-4 text-cyan-400" /></div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  <strong className="text-white">QNB Finansbank</strong> tatil kredilerinde son 7 günde %15 daha hızlı sonuç veriyor.
                </p>
              </div>
              <div className="flex gap-4">
                <div className="p-2 bg-white/10 rounded-lg h-fit"><AlertTriangle className="w-4 h-4 text-amber-400" /></div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  <strong className="text-white">İş Bankası</strong> onay oranları haftalık bazda %2.4 düşüş eğiliminde.
                </p>
              </div>
            </div>
          </div>
          <div className="pt-8">
            <button className="w-full py-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-colors font-bold text-center flex items-center justify-center gap-2 group">
              Tam Raporu İncele
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      <section className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-xl font-bold">Son Başvurular</h2>
          <div className="flex gap-2">
            <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors"><Filter className="w-5 h-5 text-slate-400" /></button>
            <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors"><MoreVertical className="w-5 h-5 text-slate-400" /></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-xs uppercase tracking-widest bg-slate-50 font-bold">
                <th className="px-8 py-4">Kullanıcı</th>
                <th className="px-8 py-4">Tutar</th>
                <th className="px-8 py-4">Vade</th>
                <th className="px-8 py-4">Banka</th>
                <th className="px-8 py-4">Durum</th>
                <th className="px-8 py-4 text-right">İşlem</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: 'Ahmet Erdemir', id: '#TF-98421', amount: '₺45.000', term: '12 Ay', bank: 'QNB', bankColor: 'bg-blue-600', status: 'Onaylandı', statusColor: 'bg-emerald-50 text-emerald-700' },
                { name: 'Selin Yılmaz', id: '#TF-98418', amount: '₺120.000', term: '24 Ay', bank: 'Garanti', bankColor: 'bg-emerald-600', status: 'Beklemede', statusColor: 'bg-amber-50 text-amber-700' },
                { name: 'Murat Kaya', id: '#TF-98415', amount: '₺32.500', term: '9 Ay', bank: 'İş Bankası', bankColor: 'bg-rose-600', status: 'Reddedildi', statusColor: 'bg-rose-50 text-rose-700' },
                { name: 'Burcu Aydın', id: '#TF-98412', amount: '₺85.000', term: '18 Ay', bank: 'QNB', bankColor: 'bg-blue-600', status: 'Onaylandı', statusColor: 'bg-emerald-50 text-emerald-700' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-cyan-50 text-cyan-600 flex items-center justify-center font-bold text-xs">
                        {row.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="font-bold text-sm text-slate-900">{row.name}</p>
                        <p className="text-xs text-slate-400 font-medium">{row.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 font-bold text-sm">{row.amount}</td>
                  <td className="px-8 py-5 text-sm font-medium text-slate-600">{row.term}</td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <div className={cn("w-2 h-2 rounded-full", row.bankColor)} />
                      <span className="text-sm font-bold text-slate-700">{row.bank}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span className={cn("px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider", row.statusColor)}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="text-cyan-600 hover:underline text-sm font-bold">Detay</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-8 py-6 bg-slate-50 flex justify-between items-center text-sm font-bold">
          <span className="text-slate-400">50 kayıttan 1-4 arası gösteriliyor</span>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg border border-slate-200 hover:bg-white transition-colors disabled:opacity-50" disabled>Önceki</button>
            <button className="px-4 py-2 rounded-lg border border-slate-200 hover:bg-white transition-colors">Sonraki</button>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold mb-6">Piyasa Ortalama Faiz Matrisi</h2>
        <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
          {[
            { term: '6 Ay Vade', rate: '%3.12', change: '-0.05%', up: false },
            { term: '12 Ay Vade', rate: '%3.45', change: '+0.12%', up: true },
            { term: '18 Ay Vade', rate: '%3.68', change: '0.00%', up: null },
            { term: '24 Ay Vade', rate: '%3.89', change: '+0.08%', up: true },
          ].map((item, i) => (
            <div key={i} className="flex-none w-64 p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">{item.term}</p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-black text-slate-900">{item.rate}</span>
                <span className="text-xs text-slate-400 font-bold">ort.</span>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-200 flex justify-between items-center">
                <span className={cn(
                  "text-xs font-bold flex items-center gap-1",
                  item.up === true ? "text-rose-600" : item.up === false ? "text-emerald-600" : "text-slate-400"
                )}>
                  {item.up === true && <TrendingUp className="w-3 h-3" />}
                  {item.up === false && <TrendingDown className="w-3 h-3" />}
                  {item.change}
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">Haftalık Değişim</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
