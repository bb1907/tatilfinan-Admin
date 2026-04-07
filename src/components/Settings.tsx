import React from 'react';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Globe, 
  CreditCard, 
  Database, 
  Zap,
  ChevronRight,
  Save
} from 'lucide-react';
import { cn } from '../lib/utils';

export const Settings: React.FC = () => {
  const sections = [
    { id: 'profile', label: 'Profil Ayarları', icon: User, description: 'Kişisel bilgileriniz ve güvenlik tercihleriniz.' },
    { id: 'notifications', label: 'Bildirimler', icon: Bell, description: 'Hangi durumlarda bildirim alacağınızı seçin.' },
    { id: 'security', label: 'Güvenlik', icon: Shield, description: 'Şifre, 2FA ve oturum yönetimi.' },
    { id: 'billing', label: 'Ödeme ve Faturalandırma', icon: CreditCard, description: 'Abonelik planınız ve fatura geçmişiniz.' },
    { id: 'api', label: 'API ve Entegrasyonlar', icon: Zap, description: 'Üçüncü taraf servis bağlantıları ve API anahtarları.' },
    { id: 'system', label: 'Sistem Tercihleri', icon: Database, description: 'Dil, tema ve bölgesel ayarlar.' },
  ];

  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Ayarlar</h2>
        <p className="text-slate-500 mt-1 font-medium">Platform tercihlerini ve sistem yapılandırmasını buradan yönetin.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-2">
          {sections.map((section) => (
            <button
              key={section.id}
              className={cn(
                "w-full text-left p-4 rounded-2xl transition-all flex items-center gap-4 group",
                section.id === 'profile' ? "bg-cyan-600 text-white shadow-lg shadow-cyan-600/20" : "hover:bg-slate-100 text-slate-600"
              )}
            >
              <div className={cn(
                "p-2 rounded-xl",
                section.id === 'profile' ? "bg-white/20" : "bg-slate-100 group-hover:bg-white"
              )}>
                <section.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-sm">{section.label}</p>
              </div>
              <ChevronRight className={cn("w-4 h-4 opacity-50", section.id === 'profile' ? "block" : "hidden group-hover:block")} />
            </button>
          ))}
        </div>

        <div className="md:col-span-2 space-y-8">
          <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold mb-8">Profil Bilgileri</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-6 mb-8">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100" 
                  alt="Profile" 
                  className="w-20 h-20 rounded-full border-4 border-slate-50 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <button className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold hover:opacity-90 transition-all">Fotoğrafı Değiştir</button>
                  <p className="text-[10px] text-slate-400 mt-2 font-bold uppercase tracking-widest">JPG, GIF veya PNG. Max 2MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Ad Soyad</label>
                  <input type="text" defaultValue="Ahmet Yılmaz" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-cyan-500/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">E-posta Adresi</label>
                  <input type="email" defaultValue="ahmet.yilmaz@tatilfinans.com" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-cyan-500/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Telefon</label>
                  <input type="text" defaultValue="+90 532 123 45 67" className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-cyan-500/20" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Departman</label>
                  <select className="w-full bg-slate-50 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-cyan-500/20">
                    <option>Yönetim</option>
                    <option>Finans</option>
                    <option>Operasyon</option>
                  </select>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-100 flex justify-end gap-4">
                <button className="px-6 py-3 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-50 transition-colors">İptal</button>
                <button className="px-6 py-3 rounded-xl bg-cyan-600 text-white text-sm font-bold shadow-lg shadow-cyan-600/20 hover:opacity-90 transition-all flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  Değişiklikleri Kaydet
                </button>
              </div>
            </div>
          </div>

          <div className="bg-rose-50 rounded-[2rem] p-8 border border-rose-100">
            <h3 className="text-lg font-bold text-rose-900 mb-2">Tehlikeli Bölge</h3>
            <p className="text-sm text-rose-700 mb-6">Hesabınızı sildiğinizde tüm verileriniz kalıcı olarak kaldırılacaktır. Bu işlem geri alınamaz.</p>
            <button className="px-6 py-3 bg-rose-600 text-white rounded-xl text-sm font-bold hover:bg-rose-700 transition-colors">Hesabı Kalıcı Olarak Sil</button>
          </div>
        </div>
      </div>
    </div>
  );
};
