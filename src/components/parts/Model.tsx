
import React from 'react';
import { X, Info, ChevronRight, Settings, ArrowDownUp, Zap, MousePointer2, Check, ChevronDown } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  width?: string;
}

const ModalBase: React.FC<ModalProps> = ({ isOpen, onClose, title, children, width = "420px" }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/80 backdrop-blur-[2px] animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-[#0a0a0c] border border-[#1e1e1e] rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200"
        style={{ width }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 py-3 flex items-center justify-between border-b border-[#1e1e1e]">
          <h3 className="text-[15px] font-bold text-white tracking-tight">{title}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors p-1 hover:bg-[#1e1e1e] rounded">
            <X size={18} />
          </button>
        </div>
        <div className="p-4 overflow-y-auto max-h-[85vh] custom-scrollbar">{children}</div>
      </div>
    </div>
  );
};

export const BlacklistModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => (
  <ModalBase isOpen={isOpen} onClose={onClose} title="Blacklist" width="480px">
    <div className="space-y-4">
      <div className="flex gap-2">
        <input 
          type="text" 
          placeholder="Enter twitter profile, dev address or keyword" 
          className="flex-1 h-10 bg-[#111114] border border-[#1e1e1e] rounded-lg px-3 text-[13px] outline-none focus:border-[#4e6ef2] transition-colors"
        />
        <button className="h-10 px-4 bg-[#4e6ef2] hover:bg-[#3b5bd9] rounded-lg text-[13px] font-bold transition-colors">
          Blacklist
        </button>
      </div>
      <div className="p-3 bg-[#1e1e1e]/30 border border-[#1e1e1e] rounded-lg flex items-center gap-3 text-gray-400">
        <Info size={16} className="text-[#4e6ef2]" />
        <span className="text-[12px]">Blacklist all types of metrics!</span>
      </div>
      <div className="flex gap-4 border-b border-[#1e1e1e] pb-1 overflow-x-auto no-scrollbar">
        {['All', 'Dev', 'CA', 'Keyword', 'Website', 'Twitter'].map((tab, i) => (
          <button key={tab} className={`pb-2 text-[13px] font-medium whitespace-nowrap transition-colors ${i === 0 ? 'text-white border-b-2 border-white' : 'text-gray-500 hover:text-gray-300'}`}>
            {tab}
          </button>
        ))}
      </div>
      <div className="h-[260px] flex items-center justify-center text-gray-600 text-[13px] italic bg-[#050505] rounded-lg border border-[#1e1e1e]">
        No blacklisted items found.
      </div>
      <div className="flex items-center justify-between pt-2">
        <span className="text-[12px] text-gray-500 font-medium">0 / 1000 blacklists</span>
        <div className="flex gap-2">
          <button className="h-9 px-4 bg-[#f43f5e] hover:bg-[#e11d48] rounded-full text-[12px] font-bold text-white">Delete All</button>
          <button className="h-9 px-4 bg-[#1e1e1e] hover:bg-[#2a2a2a] rounded-full text-[12px] font-bold border border-[#2a2a2a]">Import</button>
          <button className="h-9 px-4 bg-[#1e1e1e] hover:bg-[#2a2a2a] rounded-full text-[12px] font-bold border border-[#2a2a2a]">Export</button>
        </div>
      </div>
    </div>
  </ModalBase>
);

export const HotkeysModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => (
  <ModalBase isOpen={isOpen} onClose={onClose} title="Pulse Hotkeys">
    <div className="space-y-6">
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[14px] font-bold">Hotkeys</div>
            <div className="text-[11px] text-gray-500 mt-0.5">Quick buy tokens with custom hotkeys</div>
          </div>
          <div className="w-10 h-5 bg-[#4e6ef2] rounded-full relative cursor-pointer shadow-inner"><div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow" /></div>
        </div>
        <div className="flex items-center justify-between">
          <div className="text-[14px] font-bold">Pause live feed on Hover</div>
          <div className="w-10 h-5 bg-[#4e6ef2] rounded-full relative cursor-pointer shadow-inner"><div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full shadow" /></div>
        </div>
      </div>
      <div className="p-3 bg-[#1e1e1e]/30 border border-[#1e1e1e] rounded-lg flex items-center gap-3 text-gray-400">
        <Info size={16} className="text-[#4e6ef2]" />
        <span className="text-[12px]">Combine the Pause + Modifier + Row keys to buy tokens</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-medium text-gray-300">Pause Key</span>
        <div className="px-4 py-1.5 bg-[#1e1e1e] border border-[#2a2a2a] rounded-lg text-[13px] font-bold min-w-[90px] text-center text-white">Space</div>
      </div>
      <div className="space-y-3 p-4 border border-[#1e1e1e] rounded-xl bg-[#050505]">
        <div className="text-[12px] font-bold text-gray-400 mb-2 uppercase tracking-widest">Table Modifier Keys</div>
        {['New Pairs', 'Final Stretch', 'Migrated'].map((row, i) => (
          <div key={row} className="flex items-center justify-between gap-4">
            <span className="text-[13px] font-medium text-gray-400 w-24">{row}</span>
            <div className="flex gap-1.5">
              {['Shift', 'Ctrl', 'Alt', 'Win'].map((k) => (
                <button key={k} className={`px-2.5 py-1.5 rounded text-[11px] font-bold border transition-all ${((i===0&&k==='Shift')||(i===1&&k==='Ctrl')||(i===2&&k==='Alt')) ? 'bg-[#4e6ef2] border-[#4e6ef2] text-white' : 'bg-[#111114] border-[#2a2a2a] text-gray-500 hover:text-gray-300 hover:border-gray-600'}`}>
                  {k}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between items-center pt-2 gap-4">
        <button className="text-[13px] text-gray-500 font-bold hover:text-white flex items-center gap-2 transition-colors"><ArrowDownUp size={14} /> Reset</button>
        <button onClick={onClose} className="h-10 px-8 bg-[#4e6ef2] hover:bg-[#3b5bd9] rounded-full text-[13px] font-bold text-white transition-all shadow-lg active:scale-95">Done</button>
      </div>
    </div>
  </ModalBase>
);

export const AlertsModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => (
  <ModalBase isOpen={isOpen} onClose={onClose} title="Alerts">
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[15px] font-bold text-white">Sound Alerts</div>
          <div className="text-[13px] text-gray-500 mt-2">Play sound alerts for Tokens in Pulse</div>
        </div>
        <div className="w-12 h-6 bg-[#1e1e1e] border border-[#2a2a2a] rounded-full relative cursor-pointer"><div className="absolute left-1 top-1 w-3.5 h-3.5 bg-gray-600 rounded-full" /></div>
      </div>
      <button onClick={onClose} className="w-full h-11 bg-[#4e6ef2] hover:bg-[#3b5bd9] rounded-full text-[14px] font-bold text-white transition-all shadow-lg active:scale-95">Continue</button>
    </div>
  </ModalBase>
);

export const SnipeSettingsModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => (
  <ModalBase isOpen={isOpen} onClose={onClose} title="Snipe Settings">
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'SLIPPAGE', val: '0', icon: <MousePointer2 size={12}/> },
          { label: 'PRIORITY', val: '0', icon: <ArrowDownUp size={12}/> },
          { label: 'BRIBE', val: '0', icon: <Zap size={12}/> }
        ].map(item => (
          <div key={item.label} className="bg-[#111114] border border-[#1e1e1e] rounded-xl p-3 text-center hover:border-[#2a2a2a] transition-colors cursor-pointer group">
            <div className="text-[18px] font-bold mb-1.5 text-white group-hover:text-[#4e6ef2] transition-colors">{item.val} <span className="text-[10px] text-gray-500">%</span></div>
            <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
              {item.icon} {item.label}
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-6 py-2">
        <span className="text-[13px] font-bold text-white flex items-center gap-1.5">MEV Mode <Info size={14} className="text-gray-600" /></span>
        <div className="flex bg-[#050505] border border-[#1e1e1e] p-1 rounded-xl flex-1">
          {['Off', 'Reduced', 'Secure'].map(m => (
            <button key={m} className={`flex-1 py-1.5 rounded-lg text-[12px] font-bold transition-all ${m === 'Off' ? 'bg-[#1e1e1e] text-[#4e6ef2] shadow-sm' : 'text-gray-500 hover:text-gray-300'}`}>{m}</button>
          ))}
        </div>
      </div>
      <div className="relative group">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[11px] font-bold text-gray-500 group-focus-within:text-[#4e6ef2] transition-colors uppercase tracking-wider">RPC</div>
        <input 
          type="text" 
          placeholder="https://a...e.com" 
          className="w-full h-11 bg-[#050505] border border-[#1e1e1e] rounded-full pl-14 pr-5 text-[13px] outline-none focus:border-[#4e6ef2] transition-colors text-gray-200"
        />
      </div>
      <button onClick={onClose} className="w-full h-11 bg-[#4e6ef2] hover:bg-[#3b5bd9] rounded-full text-[14px] font-bold text-white transition-all shadow-lg active:scale-95">Continue</button>
    </div>
  </ModalBase>
);

export const TickerSettingsModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => (
  <ModalBase isOpen={isOpen} onClose={onClose} title="Ticker Row Settings" width="460px">
    <div className="space-y-7">
      <div className="space-y-3">
        <div className="text-[12px] font-bold text-gray-500 uppercase tracking-widest">Show Quickbuy</div>
        <div className="grid grid-cols-3 gap-3">
          {['Never', 'Always', 'On Hover'].map((m, i) => (
            <div key={m} className="space-y-2.5">
              <div className={`aspect-video rounded-xl border flex items-center justify-center bg-[#050505] transition-all cursor-pointer group ${i === 0 ? 'border-[#4e6ef2] ring-1 ring-[#4e6ef2]' : 'border-[#1e1e1e] hover:border-[#2a2a2a]'}`}>
                <div className="bg-[#111114] border border-[#1e1e1e] rounded-md p-2 flex items-center gap-2 shadow-lg">
                  <div className="w-3.5 h-3.5 bg-gray-700 rounded-sm" />
                  <span className="text-[10px] text-gray-400 font-bold">Ticker</span>
                  {i > 0 && <span className="bg-[#4e6ef2]/20 text-[#4e6ef2] text-[9px] px-1 rounded flex items-center gap-0.5 font-bold"><Zap size={8} /> 1.77</span>}
                </div>
              </div>
              <div className="text-center text-[12px] font-bold text-gray-400">{m}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between py-2 border-t border-[#1e1e1e] pt-5">
        <span className="text-[13px] font-bold text-gray-300">Show Active Positions Market Caps</span>
        <div className="w-10 h-5 bg-[#1e1e1e] border border-[#2a2a2a] rounded-full relative cursor-pointer"><div className="absolute left-1 top-1 w-3 h-3 bg-gray-600 rounded-full" /></div>
      </div>
      <div className="flex items-center justify-between gap-6">
        <span className="text-[13px] font-bold text-gray-300 whitespace-nowrap">Sort Watchlist By</span>
        <div className="flex gap-2 flex-1">
           <div className="flex-1 h-10 bg-[#050505] border border-[#1e1e1e] rounded-xl px-4 flex items-center justify-between text-[13px] font-bold text-white group hover:border-[#2a2a2a] cursor-pointer transition-colors">
             <span className="flex items-center gap-2"><MousePointer2 size={14} className="text-[#4e6ef2]" /> Price</span>
             <ChevronDown size={14} className="text-gray-500" />
           </div>
           <button className="h-10 w-10 bg-[#050505] border border-[#1e1e1e] rounded-xl flex items-center justify-center text-gray-500 hover:text-white hover:border-[#2a2a2a] transition-all"><ArrowDownUp size={16} /></button>
        </div>
      </div>
      <button onClick={onClose} className="w-full h-11 bg-[#4e6ef2] hover:bg-[#3b5bd9] rounded-full text-[14px] font-bold text-white transition-all shadow-lg active:scale-95">Done</button>
    </div>
  </ModalBase>
);
