import { useState } from 'react';
import { Plus, Search, Filter, Edit, Trash2, ChevronLeft, ChevronRight, TrendingUp, Package, AlertTriangle } from 'lucide-react';
import { products } from '../data';
import { formatCurrency, cn } from '../lib/utils';

export function Products() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl">Product Management</h2>
          <p className="text-sm text-zinc-500 mt-1">Manage industrial kitchen and refrigeration inventory</p>
        </div>
        <button className="flex items-center gap-2 bg-secondary-container text-on-secondary-container px-6 py-3 rounded-lg font-semibold hover:brightness-95 transition-all shadow-md">
          <Plus className="w-5 h-5" />
          Tambah Produk Baru
        </button>
      </div>

      <div className="bg-white p-4 rounded-xl border border-outline-variant shadow-industrial flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[280px] relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-secondary-container" />
          <input 
            type="text" 
            placeholder="Search products..." 
            className="w-full pl-10 pr-4 py-2 bg-zinc-50 border-none rounded-lg focus:ring-2 focus:ring-secondary-container outline-none transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Category:</span>
          <select className="px-4 py-2 border border-outline-variant rounded-lg bg-white text-sm focus:ring-2 focus:ring-secondary-container outline-none">
            <option>All Categories</option>
            <option>Cooking</option>
            <option>Refrigeration</option>
            <option>Storage</option>
            <option>Dishwashing</option>
          </select>
        </div>
        <div className="h-8 w-px bg-zinc-200"></div>
        <button className="flex items-center gap-2 px-4 py-2 border border-outline-variant rounded-lg text-sm font-semibold hover:bg-zinc-50 transition-all">
          <Filter className="w-4 h-4" />
          More Filters
        </button>
      </div>

      <div className="bg-white rounded-xl border border-outline-variant shadow-industrial overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-primary-container text-white text-[10px] font-bold uppercase tracking-wider sticky top-0">
              <tr>
                <th className="px-6 py-4">Image</th>
                <th className="px-6 py-4">Product Name & ID</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Stock</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="w-12 h-12 rounded-lg overflow-hidden border border-zinc-100 bg-zinc-50">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-bold text-zinc-900">{product.name}</div>
                    <div className="text-[10px] text-zinc-400 font-mono">{product.id}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex px-2 py-0.5 rounded text-[10px] font-bold bg-zinc-100 text-zinc-600">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-bold text-zinc-900">{formatCurrency(product.price)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       <span className={`w-2 h-2 rounded-full ${
                         product.stock > 10 ? 'bg-green-500' : 
                         product.stock > 0 ? 'bg-amber-500' : 
                         'bg-red-500'
                       }`}></span>
                       <span className={`text-xs font-semibold ${
                         product.stock > 10 ? 'text-green-700' : 
                         product.stock > 0 ? 'text-amber-700' : 
                         'text-red-700'
                       }`}>
                         {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                       </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 text-zinc-400 hover:text-secondary-container transition-colors"><Edit className="w-4 h-4" /></button>
                      <button className="p-1.5 text-zinc-400 hover:text-red-500 transition-colors"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 bg-zinc-50/50 border-t border-zinc-100 flex items-center justify-between">
          <p className="text-xs text-zinc-400">Showing 1 to 4 of 24 products</p>
          <div className="flex gap-2">
            <button className="p-2 border border-zinc-200 rounded-lg hover:bg-white disabled:opacity-50"><ChevronLeft className="w-4 h-4" /></button>
            <div className="flex items-center gap-1">
              <button className="w-8 h-8 rounded bg-secondary-container text-on-secondary-container font-bold text-sm">1</button>
              <button className="w-8 h-8 rounded hover:bg-white transition-colors text-sm font-medium">2</button>
              <button className="w-8 h-8 rounded hover:bg-white transition-colors text-sm font-medium">3</button>
              <span className="px-2 text-zinc-400">...</span>
              <button className="w-8 h-8 rounded hover:bg-white transition-colors text-sm font-medium">6</button>
            </div>
            <button className="p-2 border border-zinc-200 rounded-lg hover:bg-white"><ChevronRight className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryActionCard icon={Package} label="Total SKUs" value="1.248" color="text-blue-600" bg="bg-blue-50" />
        <SummaryActionCard icon={TrendingUp} label="Inventory Value" value="Rp 2,4 M" color="text-green-600" bg="bg-green-50" />
        <SummaryActionCard icon={AlertTriangle} label="Low Stock Items" value="14" color="text-red-600" bg="bg-red-50" fill />
      </div>
    </div>
  );
}

function SummaryActionCard({ icon: Icon, label, value, color, bg, fill }: any) {
  return (
    <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm flex items-center gap-4 transition-all hover:translate-y-[-2px] hover:shadow-md cursor-pointer">
      <div className={`w-12 h-12 ${bg} ${color} rounded-xl flex items-center justify-center`}>
        <Icon className={cn("w-6 h-6", fill && "fill-current")} />
      </div>
      <div>
        <div className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{label}</div>
        <div className="text-2xl font-bold text-zinc-900">{value}</div>
      </div>
    </div>
  );
}
