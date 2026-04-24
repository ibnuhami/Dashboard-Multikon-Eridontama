import { 
  Building, 
  Mail, 
  MapPin, 
  Phone, 
  Clock, 
  Upload, 
  CheckCircle2, 
  ShieldCheck, 
  Activity, 
  Headphones, 
  Save, 
  RotateCcw,
  CreditCard,
  Building2,
  History
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';

export function Settings() {
  const [activeTab, setActiveTab] = useState('General');

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <header>
        <h2 className="text-3xl text-primary-container">Dashboard Settings</h2>
        <p className="text-sm text-zinc-500 mt-1">Manage your industrial portal configuration and store parameters.</p>
      </header>

      <div className="bg-white rounded-xl border border-outline-variant shadow-industrial overflow-hidden">
        <div className="border-b border-zinc-100">
          <nav className="flex px-6 overflow-x-auto no-scrollbar">
            {['General', 'Payment & Shipping', 'User Permissions', 'API Integrations'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "py-4 px-6 text-xs font-bold uppercase tracking-wider transition-all border-b-2 whitespace-nowrap",
                  activeTab === tab 
                    ? "border-primary-container text-primary-container" 
                    : "border-transparent text-zinc-400 hover:text-zinc-600"
                )}
              >
                {tab}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-8 grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField label="Company Name" icon={Building} defaultValue="Multikon Erindotama" />
              <InputField label="Contact Email" icon={Mail} defaultValue="logistics@multikon.com" type="email" />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-zinc-800 uppercase tracking-widest flex items-center gap-2">
                <MapPin className="w-3 h-3" /> Official Address
              </label>
              <textarea 
                className="w-full border border-zinc-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary-container outline-none transition-all min-h-[100px] bg-zinc-50/50"
                defaultValue="Kawasan Industri Jababeka, Jl. Jababeka No.12, Bekasi, Jawa Barat 17530, Indonesia"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputField label="Customer Service Phone" icon={Phone} defaultValue="+62-21-898-4567" />
              <InputField label="Business Hours" icon={Clock} defaultValue="Mon - Fri: 08:00 - 17:00" />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 border-l border-zinc-100 pl-8">
             <div className="space-y-6">
                <label className="text-[10px] font-bold text-zinc-800 uppercase tracking-widest block">Corporate Logo</label>
                <div className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-zinc-200 rounded-xl bg-zinc-50/50 hover:bg-zinc-100/80 transition-all group cursor-pointer text-center">
                  <div className="w-32 h-32 bg-white rounded shadow-sm border border-zinc-100 mb-6 flex items-center justify-center overflow-hidden">
                     <img 
                      src="https://images.unsplash.com/photo-1614850523296-d8c1c99b29cf?auto=format&fit=crop&q=80&w=200" 
                      alt="Logo" 
                      className="w-full h-full object-contain p-4 transition-transform group-hover:scale-110" 
                    />
                  </div>
                  <div className="flex items-center gap-2 text-zinc-500 font-bold text-xs uppercase tracking-wider group-hover:text-primary-container">
                    <Upload className="w-4 h-4" />
                    Click to upload
                  </div>
                  <p className="text-[9px] text-zinc-400 mt-2">SVG, PNG, JPG (max 2MB)</p>
                </div>
             </div>
          </div>

          <div className="col-span-12 pt-8 border-t border-zinc-100 mt-4">
             <h3 className="text-xl text-primary-container mb-6">Payment & Shipping Quick-View</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <ToggleComponent label="Bank Transfer" sub="Manual verification" icon={Building2} checked />
                <ToggleComponent label="Credit Card" sub="Real-time settlement" icon={CreditCard} disabled />
                <div className="p-4 border border-zinc-200 rounded-xl bg-zinc-50/30 space-y-2">
                   <label className="text-[10px] font-bold text-zinc-800 uppercase tracking-widest block">Flat Rate Shipping (IDR)</label>
                   <div className="relative">
                     <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-zinc-400">Rp</span>
                     <input type="text" className="w-full pl-8 pr-4 py-2 border border-zinc-200 rounded bg-white text-sm focus:ring-1 focus:ring-primary-container" defaultValue="150.000" />
                   </div>
                </div>
             </div>
          </div>
        </div>

        <div className="bg-zinc-50/80 p-6 flex items-center justify-between border-t border-zinc-100">
          <div className="flex items-center gap-2 text-zinc-400">
            <History className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider">Last updated by Admin on 24 Oct 2023, 14:30 PM</span>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-2 border border-primary-container text-primary-container rounded font-bold text-sm hover:bg-primary-container hover:text-white transition-all flex items-center gap-2">
              <RotateCcw className="w-4 h-4" /> Discard
            </button>
            <button className="px-6 py-2 bg-secondary-container text-on-secondary-container rounded font-bold text-sm hover:brightness-95 transition-all shadow-md flex items-center gap-2">
              <Save className="w-4 h-4" /> Save Changes
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatusInfoCard icon={ShieldCheck} title="Security Compliance" content="Your company information is encrypted and stored according to ISO 27001 industrial standards." />
        <StatusInfoCard icon={Activity} title="ERP Sync Status" content="Settings are currently synchronized with the SAP Business One central manufacturing hub." />
        <div className="p-6 bg-primary-container border border-zinc-800 rounded-xl flex flex-col gap-3 text-white">
           <div className="w-10 h-10 rounded bg-white/10 flex items-center justify-center">
             <Headphones className="w-5 h-5 text-secondary-container" />
           </div>
           <h4 className="text-[10px] font-bold uppercase tracking-widest">System Support</h4>
           <p className="text-xs text-zinc-400 leading-relaxed">Need help with advanced configuration? Contact our technical engineering team 24/7.</p>
        </div>
      </div>
    </div>
  );
}

function InputField({ label, icon: Icon, defaultValue, type = "text" }: any) {
  return (
    <div className="space-y-2">
      <label className="text-[10px] font-bold text-zinc-800 uppercase tracking-widest flex items-center gap-2">
        <Icon className="w-3 h-3" /> {label}
      </label>
      <input 
        type={type}
        className="w-full border border-zinc-200 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-primary-container outline-none transition-all bg-zinc-50/50" 
        defaultValue={defaultValue} 
      />
    </div>
  );
}

function ToggleComponent({ label, sub, icon: Icon, checked, disabled }: any) {
  return (
    <div className={cn("p-4 border border-zinc-200 rounded-xl bg-zinc-50/30 flex items-center justify-between", disabled && "opacity-50")}>
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-white shadow-sm border border-zinc-100 rounded flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary-container" />
        </div>
        <div>
           <p className="text-[10px] font-bold text-zinc-800 uppercase tracking-widest">{label}</p>
           <p className="text-[10px] text-zinc-400">{sub}</p>
        </div>
      </div>
      <div className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
        checked ? "bg-secondary-container" : "bg-zinc-200"
      )}>
        <span className={cn(
          "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
          checked ? "translate-x-5" : "translate-x-0"
        )} />
      </div>
    </div>
  );
}

function StatusInfoCard({ icon: Icon, title, content }: any) {
  return (
    <div className="p-6 bg-white border border-zinc-200 rounded-xl flex flex-col gap-3">
       <div className="w-10 h-10 rounded bg-zinc-50 flex items-center justify-center">
         <Icon className="w-5 h-5 text-secondary-container" />
       </div>
       <h4 className="text-[10px] font-bold text-zinc-800 uppercase tracking-widest">{title}</h4>
       <p className="text-xs text-zinc-400 leading-relaxed">{content}</p>
    </div>
  );
}
