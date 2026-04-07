import React from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  UserPlus, 
  MoreVertical, 
  Eye, 
  History, 
  Ban,
  TrendingUp,
  Star,
  ShieldCheck,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Zap,
  Users
} from 'lucide-react';
import { cn } from '../lib/utils';

export const UserManagement: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Kullanıcı Yönetimi</h2>
          <p className="text-slate-500 mt-1 font-medium">Platformdaki tüm kullanıcıları ve finansal hareketlerini denetleyin.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-slate-100 text-slate-900 px-4 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 hover:bg-slate-200 transition-colors">
            <Download className="w-4 h-4" />
            Dışa Aktar
          </button>
          <button className="bg-cyan-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 shadow-lg shadow-cyan-600/20 hover:opacity-90 transition-all">
            <UserPlus className="w-4 h-4" />
            Yeni Kullanıcı
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Toplam Kullanıcı', value: '12,842', trend: '%12 artış (bu ay)', icon: Users, color: 'text-cyan-600', up: true },
          { label: 'Aktif Cüzdan Bakiyesi', value: '₺2.4M', trend: 'Güvenli İşlem', icon: ShieldCheck, color: 'text-cyan-600', up: true },
          { label: 'Grup Hesapları', value: '412', trend: 'Premium Segment', icon: Star, color: 'text-amber-600', up: true },
          { label: 'Destek Bekleyen', value: '14', trend: 'Acil Yanıt Bekliyor', icon: AlertCircle, color: 'text-rose-600', up: false },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-slate-500 font-medium text-sm">{stat.label}</p>
              <h3 className="text-3xl font-bold mt-2">{stat.value}</h3>
              <p className={cn("text-xs mt-1 flex items-center gap-1 font-bold", stat.color)}>
                {stat.up && <TrendingUp className="w-3 h-3" />}
                {stat.trend}
              </p>
            </div>
            <stat.icon className="absolute -right-4 -bottom-4 text-slate-50 w-24 h-24 group-hover:scale-110 transition-transform duration-500" />
          </div>
        ))}
      </div>

      {/* Filters Bar */}
      <div className="bg-slate-50 p-4 rounded-2xl flex flex-wrap items-center gap-4">
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl text-sm border border-slate-100">
          <span className="text-slate-400">Durum:</span>
          <select className="border-none bg-transparent p-0 text-sm font-bold focus:ring-0 cursor-pointer">
            <option>Hepsi</option>
            <option>Aktif</option>
            <option>Pasif</option>
          </select>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl text-sm border border-slate-100">
          <span className="text-slate-400">Tip:</span>
          <select className="border-none bg-transparent p-0 text-sm font-bold focus:ring-0 cursor-pointer">
            <option>Bireysel</option>
            <option>Grup</option>
          </select>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl text-sm border border-slate-100">
          <span className="text-slate-400">Tarih:</span>
          <button className="flex items-center gap-2 text-sm font-bold">
            Son 30 Gün <Filter className="w-3 h-3" />
          </button>
        </div>
        
        <div className="ml-auto flex items-center gap-4">
          <p className="text-xs text-slate-400 font-medium">12,842 sonuçtan 1-10 arası gösteriliyor</p>
          <div className="flex gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white hover:bg-slate-100 transition-colors"><ChevronLeft className="w-4 h-4" /></button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-cyan-600 text-white font-bold">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white hover:bg-slate-100 transition-colors text-sm font-bold">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-white hover:bg-slate-100 transition-colors"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-[2rem] overflow-hidden shadow-sm border border-slate-100">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-slate-50 text-left border-b border-slate-100">
              <th className="px-8 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold">Kullanıcı Bilgileri</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold text-center">Kullanıcı Tipi</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold">Toplam Harcama</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold">Cüzdan Bakiyesi</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold">Kayıt Tarihi</th>
              <th className="px-6 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold text-center">Durum</th>
              <th className="px-8 py-5 text-xs uppercase tracking-widest text-slate-400 font-bold text-right">İşlemler</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              { name: 'Caner Demir', email: 'caner.demir@email.com', phone: '+90 532 123 45 67', type: 'Bireysel', spent: '₺42.500', bookings: '8 Rezervasyon', balance: '₺1.250', date: '12 Oca 2024', status: 'Aktif', progress: 25 },
              { name: 'Ayşe Kaya', email: 'ayse.kaya@email.com', phone: '+90 544 987 65 43', type: 'Grup', spent: '₺128.900', bookings: '3 Grup Paketi', balance: '₺15.400', date: '28 Ara 2023', status: 'Aktif', progress: 75 },
              { name: 'Murat Şahin', email: 'm.sahin@email.com', phone: '+90 505 444 33 22', type: 'Bireysel', spent: '₺5.200', bookings: '1 Rezervasyon', balance: '₺0', date: '05 Ara 2023', status: 'Pasif', progress: 0 },
              { name: 'Elif Yıldız', email: 'elif.yildiz@email.com', phone: '+90 533 555 11 22', type: 'Bireysel', spent: '₺75.000', bookings: '12 Rezervasyon', balance: '₺3.200', date: '15 Şub 2024', status: 'Aktif', progress: 50 },
            ].map((user, i) => (
              <tr key={i} className={cn("hover:bg-slate-50 transition-colors", user.status === 'Pasif' && "opacity-60")}>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <img 
                      src={`https://i.pravatar.cc/100?img=${i + 20}`} 
                      className="w-10 h-10 rounded-full object-cover"
                      alt={user.name}
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="font-bold text-slate-900">{user.name}</p>
                      <p className="text-xs text-slate-500">{user.email} • {user.phone}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 text-center">
                  <span className={cn(
                    "px-3 py-1 text-[10px] font-bold uppercase rounded-full tracking-wider",
                    user.type === 'Bireysel' ? "bg-cyan-100 text-cyan-700" : "bg-amber-100 text-amber-700"
                  )}>
                    {user.type}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <p className="font-bold text-slate-900">{user.spent}</p>
                  <p className="text-[10px] text-cyan-600 font-bold">{user.bookings}</p>
                </td>
                <td className="px-6 py-5">
                  <p className="font-bold text-slate-900">{user.balance}</p>
                  <div className="w-24 h-1 bg-slate-100 rounded-full mt-2">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: `${user.progress}%` }} />
                  </div>
                </td>
                <td className="px-6 py-5 text-slate-500 text-sm font-medium">{user.date}</td>
                <td className="px-6 py-5 text-center">
                  <span className={cn(
                    "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold",
                    user.status === 'Aktif' ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"
                  )}>
                    <div className={cn("w-1.5 h-1.5 rounded-full", user.status === 'Aktif' ? "bg-emerald-600" : "bg-slate-500")} />
                    {user.status}
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <div className="flex justify-end gap-2">
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400" title="Detay"><Eye className="w-4 h-4" /></button>
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-400" title="Geçmiş"><History className="w-4 h-4" /></button>
                    <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-rose-400" title="Durum Değiştir"><Ban className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Insights Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden group">
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <span className="bg-cyan-500 text-slate-900 text-[10px] font-black px-2 py-1 rounded mb-4 inline-block uppercase tracking-widest">Aylık Analiz</span>
              <h4 className="text-4xl font-bold max-w-md leading-tight font-headline">Yüksek Değerli Kullanıcı Segmenti %18 Büyüdü</h4>
              <p className="text-slate-400 mt-4 max-w-sm">Premium grup hesapları, platformun toplam cirosunun %42'sini oluşturuyor. Bu segment için yeni sadakat programı devreye alınabilir.</p>
            </div>
            <div className="mt-8 flex gap-4">
              <button className="bg-cyan-500 text-slate-900 font-bold px-6 py-3 rounded-xl hover:bg-cyan-400 transition-all active:scale-95">Raporu Görüntüle</button>
              <button className="text-white font-bold px-6 py-3 border border-white/20 rounded-xl hover:bg-white/10 transition-all">Strateji Planla</button>
            </div>
          </div>
          <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-40 mix-blend-overlay">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bbbda5366391?auto=format&fit=crop&q=80&w=400" 
              className="h-full w-full object-cover"
              alt="Analytics"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="bg-amber-600 text-white rounded-[2rem] p-8 flex flex-col justify-between">
          <div>
            <Zap className="w-10 h-10 mb-4" />
            <h4 className="text-2xl font-bold font-headline">Hızlı İşlemler</h4>
            <div className="mt-6 space-y-3">
              {[
                'Riskli Hesapları Listele',
                'Cüzdan Limitlerini Güncelle',
                'Doğrulama Bekleyenler (12)'
              ].map((action, i) => (
                <button key={i} className="w-full text-left p-4 bg-white/10 hover:bg-white/20 rounded-2xl flex items-center justify-between group transition-all">
                  <span className="font-bold text-sm">{action}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              ))}
            </div>
          </div>
          <p className="text-white/60 text-xs mt-6 italic">Son işlem: 14 dakika önce (Sistem tarafından otomatik doğrulama)</p>
        </div>
      </div>
    </div>
  );
};
