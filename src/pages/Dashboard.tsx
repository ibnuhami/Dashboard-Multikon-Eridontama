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
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  ShoppingBag, 
  PieChart as PieChartIcon, 
  Package,
  Calendar,
  Download,
  MoreVertical
} from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { orders } from '../data';

const chartData = [
  { month: 'Jan', revenue: 45 },
  { month: 'Feb', revenue: 55 },
  { month: 'Mar', revenue: 48 },
  { month: 'Apr', revenue: 72 },
  { month: 'Mei', revenue: 60 },
  { month: 'Jun', revenue: 85 },
  { month: 'Jul', revenue: 95, current: true },
  { month: 'Agu', revenue: 78 },
  { month: 'Sep', revenue: 65 },
  { month: 'Okt', revenue: 58 },
  { month: 'Nov', revenue: 70 },
  { month: 'Des', revenue: 82 },
];

export function Dashboard() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl">Sales Overview</h2>
          <p className="text-sm text-zinc-500">Monitoring performa penjualan industri secara real-time.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-white border border-outline-variant rounded-lg shadow-sm cursor-pointer hover:bg-surface-container transition-all">
            <Calendar className="w-4 h-4 text-secondary-container" />
            <span className="text-xs font-bold uppercase tracking-wider">01 Jan 2024 - 31 Jan 2024</span>
          </div>
          <button className="flex items-center gap-2 px-6 py-2 bg-primary-container text-white rounded-lg text-sm font-semibold hover:bg-zinc-800 transition-all shadow-md">
            <Download className="w-4 h-4" />
            Ekspor Laporan
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value="Rp 2,48 M" trend={12.5} type="revenue" />
        <StatCard title="Total Orders" value="1.248" trend={8.2} type="orders" />
        <StatCard title="Avg. Order Value" value="Rp 1,9 jt" trend={-2.1} type="avg" />
        <StatCard title="Products In Stock" value="4.812" info="98% Re-order level" type="stock" />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 bg-white rounded-xl border border-outline-variant shadow-industrial">
          <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100">
            <h4 className="text-lg">Revenue Over Time</h4>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 font-sans">
                <span className="w-3 h-3 rounded-full bg-primary-container"></span>
                <span className="text-xs text-zinc-500">2024</span>
              </div>
              <div className="flex items-center gap-1.5 font-sans">
                <span className="w-3 h-3 rounded-full bg-secondary-container"></span>
                <span className="text-xs text-zinc-500">2023</span>
              </div>
            </div>
          </div>
          <div className="p-6 h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f1f1" />
                <XAxis 
                  dataKey="month" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 600, fill: '#888' }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#888' }}
                />
                <Tooltip 
                  cursor={{ fill: 'transparent' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Bar dataKey="revenue" radius={[2, 2, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.current ? '#fdb15e' : '#0a1b35'} 
                      className="transition-all duration-300 hover:opacity-80"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 bg-white rounded-xl border border-outline-variant shadow-industrial flex flex-col">
          <div className="px-6 py-4 border-b border-zinc-100">
            <h4 className="text-lg">Inventory Status</h4>
          </div>
          <div className="p-6 flex-1 space-y-6">
            <ProgressItem label="Peralatan Berat" value={85} color="bg-primary-container" />
            <ProgressItem label="Bahan Baku Beton" value={42} color="bg-secondary-container" />
            <ProgressItem label="Suku Cadang" value={68} color="bg-primary-container" />
          </div>
          <div className="p-6 bg-surface-container-low border-t border-zinc-100 mt-auto rounded-b-xl">
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 bg-white border border-outline-variant rounded-lg">
                <PieChartIcon className="w-6 h-6 text-secondary-container" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-zinc-500 tracking-wider">Insight Produksi</p>
                <p className="text-sm font-semibold">Stok besi beton menipis di Gudang B.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-outline-variant shadow-industrial overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100">
          <h4 className="text-lg">Recent Orders</h4>
          <button className="text-sm font-semibold text-secondary-container hover:underline transition-all">Lihat Semua</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-primary-container text-white text-[10px] font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-3">Order ID</th>
                <th className="px-6 py-3">Customer Name</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Amount</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-zinc-50 transition-colors group">
                  <td className="px-6 py-4 font-bold text-zinc-900">{order.id}</td>
                  <td className="px-6 py-4 text-sm font-medium">{order.customerName}</td>
                  <td className="px-6 py-4 text-sm text-zinc-500">{order.date}</td>
                  <td className="px-6 py-4 text-sm font-bold">{formatCurrency(order.amount)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                      order.status === 'Completed' ? 'bg-green-50 text-green-700' :
                      order.status === 'Processing' ? 'bg-blue-50 text-blue-700' :
                      'bg-amber-50 text-amber-700'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-zinc-400 hover:text-secondary-container transition-colors">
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
}

function StatCard({ title, value, trend, info, type }: { title: string, value: string, trend?: number, info?: string, type: string }) {
  const Icon = type === 'revenue' ? DollarSign : type === 'orders' ? ShoppingBag : type === 'avg' ? BarChart : Package;
  
  return (
    <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-industrial">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider mb-1">{title}</p>
          <h3 className="text-2xl">{value}</h3>
        </div>
        <div className={`p-2 rounded-lg ${
          type === 'revenue' ? 'bg-amber-50 text-amber-600' :
          type === 'orders' ? 'bg-blue-50 text-blue-600' :
          type === 'avg' ? 'bg-purple-50 text-purple-600' :
          'bg-green-50 text-green-600'
        }`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2">
        {trend && (
          <span className={`flex items-center text-[10px] font-bold ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {trend > 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
            {Math.abs(trend)}%
          </span>
        )}
        {info && <span className="text-[10px] font-bold text-amber-600">{info}</span>}
        <span className="text-[10px] text-zinc-400">{trend ? 'vs bulan lalu' : 'Updated 5m ago'}</span>
      </div>
    </div>
  );
}

function ProgressItem({ label, value, color }: { label: string, value: number, color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="text-zinc-500 font-medium">{label}</span>
        <span className="font-bold text-zinc-900">{value}%</span>
      </div>
      <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
        <div className={`${color} h-full transition-all duration-1000`} style={{ width: `${value}%` }}></div>
      </div>
    </div>
  );
}
