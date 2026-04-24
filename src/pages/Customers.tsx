import { 
  Users, 
  Download, 
  Plus, 
  Search, 
  TrendingUp, 
  X,
  Filter,
  ChevronLeft,
  ChevronRight,
  FileEdit
} from 'lucide-react';
import { customers } from '../data';
import { formatCurrency, cn } from '../lib/utils';

export function Customers() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl text-primary-container leading-tight">Customers</h2>
          <nav className="flex items-center text-xs text-on-primary-container mt-1 font-medium">
            <span>Directory</span>
            <span className="mx-2 text-zinc-300">/</span>
            <span className="text-secondary-container">All Customers</span>
          </nav>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-2 bg-white border border-outline-variant text-zinc-700 font-semibold text-sm rounded-lg hover:bg-zinc-50 transition-all shadow-sm">
            <Download className="w-4 h-4 text-zinc-500" />
            Export CSV
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-secondary-container text-on-secondary-container font-semibold text-sm rounded-lg hover:brightness-95 transition-all shadow-sm">
            <Plus className="w-4 h-4" />
            Add New Customer
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-4 bg-white p-6 rounded-xl border border-outline-variant shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-2">Total Active Customers</p>
            <h3 className="text-4xl text-primary-container">1.284</h3>
          </div>
          <div className="mt-6 flex items-center gap-2">
            <span className="px-2 py-0.5 bg-green-50 text-green-700 text-[10px] font-bold rounded-full flex items-center gap-1 border border-green-100">
              <TrendingUp className="w-3 h-3" />
              +12%
            </span>
            <span className="text-xs text-zinc-400">vs last quarter</span>
          </div>
        </div>

        <div className="md:col-span-8 bg-white p-6 rounded-xl border border-outline-variant shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">Quick Filters</p>
            <button className="text-xs font-bold text-secondary-container flex items-center gap-1 hover:underline">
              Clear All <X className="w-3 h-3" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Sector</label>
              <select className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-secondary-container outline-none bg-zinc-50/50">
                <option>All Industries</option>
                <option>Manufacturing</option>
                <option>Logistics</option>
                <option>Construction</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block">Spend Tier</label>
              <select className="w-full border border-outline-variant rounded-lg p-2 text-sm focus:ring-2 focus:ring-secondary-container outline-none bg-zinc-50/50">
                <option>Any Amount</option>
                <option>High (&gt; Rp 100 jt)</option>
                <option>Medium (Rp 25-100 jt)</option>
                <option>Low (&lt; Rp 25 jt)</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full h-[38px] bg-primary-container text-white rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-zinc-800 transition-colors">
                <Filter className="w-4 h-4" />
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-outline-variant bg-zinc-50/30 flex items-center justify-between">
          <h4 className="text-lg text-primary-container">Customer Directory</h4>
          <div className="flex items-center gap-4">
            <span className="text-xs text-zinc-400">Showing 1-10 of 1.284 customers</span>
            <div className="flex gap-1">
              <button className="p-1 rounded border border-outline-variant hover:bg-white disabled:opacity-50"><ChevronLeft className="w-4 h-4" /></button>
              <button className="p-1 rounded border border-outline-variant hover:bg-white"><ChevronRight className="w-4 h-4" /></button>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-primary-container text-white text-[10px] font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Customer Info</th>
                <th className="px-6 py-4">Company Name</th>
                <th className="px-6 py-4">Phone Number</th>
                <th className="px-6 py-4">Total Orders</th>
                <th className="px-6 py-4 text-right">Total Spent</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {customers.map((customer) => (
                <tr key={customer.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      {customer.image ? (
                        <img src={customer.image} alt={customer.name} className="w-10 h-10 rounded-full border border-zinc-100 object-cover" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center font-bold text-zinc-500 text-sm">
                          {customer.name.split(' ').map(n => n[0]).join('')}
                        </div>
                      )}
                      <div>
                        <p className="font-bold text-zinc-900 text-sm">{customer.name}</p>
                        <p className="text-xs text-zinc-400">{customer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-semibold text-zinc-900">{customer.company}</span>
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-zinc-500">{customer.phone}</td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-zinc-100 text-primary-container border border-zinc-200">
                      {customer.totalOrders} Orders
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-zinc-900">{formatCurrency(customer.totalSpent)}</td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-2 text-zinc-400 hover:text-secondary-container hover:bg-zinc-50 transition-all rounded-md">
                      <FileEdit className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 bg-zinc-50/30 border-t border-outline-variant flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-xs text-zinc-500">Rows per page:</span>
            <select className="border border-zinc-200 rounded p-1 text-xs outline-none bg-white">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>
          </div>
          <div className="flex items-center gap-6">
             <div className="flex gap-1">
               {[1, 2, 3, '...', 129].map((p, i) => (
                 <button key={i} className={cn(
                   "w-8 h-8 rounded flex items-center justify-center text-xs font-bold transition-all",
                   p === 1 ? "bg-secondary-container text-on-secondary-container" : "hover:bg-zinc-100 text-zinc-500"
                 )}>
                   {p}
                 </button>
               ))}
             </div>
             <div className="flex items-center gap-4">
               <button className="text-xs font-bold text-zinc-500 hover:text-secondary-container">Previous</button>
               <button className="text-xs font-bold text-zinc-900 hover:text-secondary-container">Next</button>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
