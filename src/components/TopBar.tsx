import { Search, Bell, HelpCircle } from 'lucide-react';

export function TopBar() {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between h-16 px-8 bg-white/80 backdrop-blur-md border-b border-outline-variant shadow-sm transition-all duration-300">
      <div className="flex items-center flex-1 gap-6">
        <div className="relative w-full max-w-md group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400 group-focus-within:text-secondary-container transition-colors" />
          <input
            type="text"
            placeholder="Cari data, produk, atau pesanan..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-surface-container border-none rounded-lg focus:ring-2 focus:ring-secondary-container focus:outline-none transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-md hover:bg-surface-container transition-colors">
          <Bell className="w-5 h-5 text-zinc-600" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="p-2 rounded-md hover:bg-surface-container transition-colors">
          <HelpCircle className="w-5 h-5 text-zinc-600" />
        </button>
        <div className="h-8 w-px bg-zinc-200 mx-2"></div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-bold text-zinc-900 font-display">Admin Portal</span>
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100" 
            alt="Profile" 
            className="w-8 h-8 rounded-full border border-zinc-200"
          />
        </div>
      </div>
    </header>
  );
}
