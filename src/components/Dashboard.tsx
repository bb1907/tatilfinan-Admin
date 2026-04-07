import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  CreditCard, 
  ShoppingBag, 
  Compass,
  Download,
  Calendar,
  MoreVertical,
  ArrowUpRight
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { cn } from '../lib/utils';

const growthData = [
  { name: 'JAN', packages: 200, flights: 150 },
  { name: 'FEB', packages: 300, flights: 200 },
  { name: 'MAR', packages: 250, flights: 180 },
  { name: 'APR', packages: 400, flights: 300 },
  { name: 'MAY', packages: 350, flights: 250 },
  { name: 'JUN', packages: 500, flights: 400 },
];

const paymentData = [
  { name: 'Credit Card', value: 45, color: '#00647c' },
  { name: 'POS', value: 25, color: '#4f5e7f' },
  { name: 'Bank Loan', value: 15, color: '#825100' },
  { name: 'Wallet', value: 15, color: '#007f9d' },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Executive Overview</h2>
          <p className="text-secondary mt-1 font-medium">Real-time performance metrics for Tatil Finans Ecosystem</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-surface-container-highest px-4 py-2.5 rounded-xl text-sm font-bold text-on-surface-variant flex items-center gap-2 hover:bg-surface-container-high transition-colors">
            <Calendar className="w-4 h-4" />
            Last 30 Days
          </button>
          <button className="bg-primary px-4 py-2.5 rounded-xl text-sm font-bold text-white flex items-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/20">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Revenue', value: '$4.2M', trend: '+12.5%', icon: CreditCard, color: 'primary', up: true },
          { label: 'Active Users', value: '12,450', trend: '+5.2%', icon: Users, color: 'secondary', up: true },
          { label: 'Avg Booking', value: '$1,250', trend: '-2.1%', icon: ShoppingBag, color: 'tertiary', up: false },
          { label: 'Top Destination', value: 'Bali, ID', trend: 'Trending', icon: Compass, color: 'primary', up: true, avatars: true },
        ].map((metric, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <div className={cn(
                "p-3 rounded-2xl",
                metric.color === 'primary' ? "bg-cyan-50 text-cyan-600" : 
                metric.color === 'secondary' ? "bg-slate-50 text-slate-600" : "bg-amber-50 text-amber-600"
              )}>
                <metric.icon className="w-6 h-6" />
              </div>
              <div className={cn(
                "text-xs font-bold flex items-center gap-1",
                metric.up ? "text-emerald-600" : "text-rose-600"
              )}>
                {metric.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {metric.trend}
              </div>
            </div>
            <p className="text-secondary text-sm font-medium">{metric.label}</p>
            <h3 className="text-2xl font-extrabold mt-1">{metric.value}</h3>
            
            {metric.avatars ? (
              <div className="mt-4 flex -space-x-2">
                {[1, 2, 3].map(n => (
                  <img 
                    key={n}
                    src={`https://i.pravatar.cc/100?img=${n + 10}`} 
                    className="w-8 h-8 rounded-full border-2 border-white object-cover"
                    alt="User"
                  />
                ))}
                <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold border-2 border-white">+840</div>
              </div>
            ) : (
              <div className="mt-4 h-12 flex items-end gap-1">
                {[40, 60, 30, 80, 100].map((h, j) => (
                  <div 
                    key={j} 
                    className={cn(
                      "w-full rounded-t-sm transition-all duration-500",
                      metric.color === 'primary' ? "bg-cyan-500/20 group-hover:bg-cyan-500" :
                      metric.color === 'secondary' ? "bg-slate-500/20 group-hover:bg-slate-500" : "bg-amber-500/20 group-hover:bg-amber-500",
                      j === 4 && (metric.color === 'primary' ? "bg-cyan-500" : metric.color === 'secondary' ? "bg-slate-500" : "bg-amber-500")
                    )}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold">Monthly Growth & Revenue</h3>
              <p className="text-secondary text-sm">Performance comparison of travel products</p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-600" />
                <span className="text-xs font-semibold">Packages</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-300" />
                <span className="text-xs font-semibold">Flights</span>
              </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={growthData}>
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
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="packages" 
                  stroke="#00647c" 
                  strokeWidth={4} 
                  dot={false}
                  activeDot={{ r: 6, fill: '#00647c', strokeWidth: 0 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="flights" 
                  stroke="#cbd5e1" 
                  strokeWidth={4} 
                  dot={false}
                  activeDot={{ r: 6, fill: '#cbd5e1', strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold mb-1">Payment Method Split</h3>
          <p className="text-secondary text-sm mb-8">Channel distribution overview</p>
          <div className="flex flex-col items-center">
            <div className="relative w-48 h-48 mb-8">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={paymentData}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {paymentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-black text-slate-900">100%</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 w-full">
              {paymentData.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-bold text-slate-600">{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-8 flex items-center justify-between">
            <h3 className="text-xl font-bold">Recent Transactions</h3>
            <button className="text-cyan-600 text-sm font-bold hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-400 uppercase text-[10px] font-bold tracking-widest">
                  <th className="px-8 py-4">User</th>
                  <th className="px-8 py-4">Amount</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4">Date</th>
                  <th className="px-8 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  { name: 'John Doe', amount: '$2,450.00', status: 'Paid', date: 'Oct 24, 2023', color: 'bg-cyan-100 text-cyan-700' },
                  { name: 'Sarah Miller', amount: '$890.00', status: 'Pending', date: 'Oct 23, 2023', color: 'bg-amber-100 text-amber-700' },
                  { name: 'Robert Brown', amount: '$3,120.00', status: 'Refunded', date: 'Oct 22, 2023', color: 'bg-rose-100 text-rose-700' },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 text-xs font-bold">
                          {row.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-bold">{row.name}</span>
                      </div>
                    </td>
                    <td className="px-8 py-4 font-bold text-sm">{row.amount}</td>
                    <td className="px-8 py-4">
                      <span className={cn("px-3 py-1 text-[10px] font-black rounded-full uppercase", row.color)}>
                        {row.status}
                      </span>
                    </td>
                    <td className="px-8 py-4 text-sm text-slate-500">{row.date}</td>
                    <td className="px-8 py-4 text-right">
                      <button className="text-slate-400 hover:text-slate-600 transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col">
          <div className="mb-6">
            <h3 className="text-xl font-bold mb-1">Referral Growth</h3>
            <p className="text-secondary text-sm">Group booking viral trends</p>
          </div>
          <div className="flex-1 space-y-6">
            {[
              { label: 'Organic Reach', value: 64, color: 'bg-cyan-600' },
              { label: 'Group Referrals', value: 28, color: 'bg-amber-600' },
              { label: 'Social Invites', value: 12, color: 'bg-slate-600' },
            ].map((item, i) => (
              <div key={i} className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span>{item.label}</span>
                  <span className="text-slate-900">{item.value}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={cn("h-full rounded-full", item.color)} style={{ width: `${item.value}%` }} />
                </div>
              </div>
            ))}
            
            <div className="mt-8 p-4 bg-cyan-50 rounded-2xl border border-cyan-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-white rounded-lg text-cyan-600 shadow-sm">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
                <span className="text-sm font-bold text-slate-900">Viral Coefficient: 1.24</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                Referral velocity has increased by 15% since the last Maldives campaign launch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
