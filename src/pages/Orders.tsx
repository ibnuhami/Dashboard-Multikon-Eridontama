import { Search, Calendar, Download, Plus, Eye, Filter } from 'lucide-react';
import { orders } from '../data';
import { formatCurrency, cn } from '../lib/utils';

export function Orders() {
  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl text-primary-container">Order Management</h2>
          <p className="text-sm text-zinc-500 mt-1">Monitor and process industrial procurement orders</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-outline-variant px-4 py-2 rounded-lg text-sm font-semibold hover:bg-zinc-50 transition-all shadow-sm">
            <Download className="w-4 h-4" />
            Export CSV
          </button>
          <button className="flex items-center gap-2 bg-secondary-container text-on-secondary-container px-4 py-2 rounded-lg text-sm font-semibold hover:brightness-95 transition-all shadow-sm">
            <Plus className="w-4 h-4" />
            Create Order
          </button>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm grid grid-cols-12 gap-6 items-end">
        <div className="col-span-12 lg:col-span-5">
          <label className="block text-[10px] font-bold text-primary-container mb-2 uppercase tracking-wider">Search Order</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Search by Order ID or Name..." 
              className="w-full pl-10 pr-4 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary-container outline-none text-sm transition-all"
            />
          </div>
        </div>
        <div className="col-span-12 md:col-span-4 lg:col-span-3">
          <label className="block text-[10px] font-bold text-primary-container mb-2 uppercase tracking-wider">Date Range</label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              placeholder="Select dates" 
              className="w-full pl-10 pr-4 py-2 border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary-container outline-none text-sm transition-all"
            />
          </div>
        </div>
        <div className="col-span-12 md:col-span-4 lg:col-span-3">
          <label className="block text-[10px] font-bold text-primary-container mb-2 uppercase tracking-wider">Status</label>
          <select className="w-full px-4 py-2 border border-outline-variant rounded-lg bg-white focus:ring-2 focus:ring-secondary-container outline-none text-sm appearance-none">
            <option>All Statuses</option>
            <option>Processing</option>
            <option>Shipped</option>
            <option>Canceled</option>
          </select>
        </div>
        <div className="col-span-12 lg:col-span-1">
          <button className="w-full flex items-center justify-center p-2 bg-primary-container text-white rounded-lg hover:bg-zinc-800 transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-primary-container text-white text-[10px] font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Date & Time</th>
                <th className="px-6 py-4">Customer Details</th>
                <th className="px-6 py-4">Total Amount</th>
                <th className="px-6 py-4 text-center">Payment</th>
                <th className="px-6 py-4 text-center">Fulfillment</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-surface-container-low transition-colors group">
                  <td className="px-6 py-4 font-bold text-primary-container">{order.id}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium">{order.date}</div>
                    <div className="text-[10px] text-zinc-400">{order.time}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold text-primary-container">{order.customerName}</div>
                    <div className="text-[10px] text-zinc-500">{order.company}</div>
                  </td>
                  <td className="px-6 py-4 font-bold text-primary-container">{formatCurrency(order.amount)}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-[10px] font-bold",
                      order.paymentStatus === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    )}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={cn(
                      "px-2.5 py-1 rounded-full text-[10px] font-bold",
                      order.fulfillmentStatus === 'Shipped' ? 'bg-green-100 text-green-700' :
                      order.fulfillmentStatus === 'Processing' ? 'bg-blue-100 text-blue-700' :
                      'bg-red-100 text-red-700'
                    )}>
                      {order.fulfillmentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="flex items-center gap-1.5 text-secondary-container hover:brightness-90 transition-all font-bold text-xs ml-auto">
                      <Eye className="w-4 h-4" />
                      View Details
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
