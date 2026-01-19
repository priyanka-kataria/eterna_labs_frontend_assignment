'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  Settings,
  HelpCircle,
  List,
  ChevronDown,
  Bookmark,
  Keyboard,
  Volume2,
  Target,
  Zap,
  BarChart2,
  Star,
  Wallet,
  X,
  Hash,
  SearchIcon,
  Eye,
  Circle,
  RotateCcw,
  Check,
  Sparkles,
} from 'lucide-react';

import { Tooltip } from '../atoms/Tooltip';
import {
  BlacklistModal,
  HotkeysModal,
  AlertsModal,
  SnipeSettingsModal,
} from './Model';

export default function Toolbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleMenu = (name: string) => {
    setActiveMenu(activeMenu === name ? null : name);
  };

  return (
    <section
      ref={containerRef}
      className="w-full  bg-[#050505] select-none mt-[58px]"
    >
       <div className="h-[35px] px-4 flex items-center gap-[8px] border-b border-[#1e1e1e]">
                    <div className="flex flex-row h-full items-center z-20 gap-[8px]">
                         <span className="contents">
                              <button type="button" className="min-w-[24px] min-h-[24px] flex items-center justify-center text-gray-500 hover:text-[#efefef] hover:bg-[#1e1e1e]/60 transition-colors duration-125 ease-in-out rounded-[4px]">
                                   <Settings size={14} />
                              </button>
                         </span>
                         <div className="w-[.5px] h-3 bg-[#1e1e1e]" />
                         <span className="contents">
                              <button type="button" className="min-w-[24px] min-h-[24px] flex items-center justify-center text-gray-500 hover:text-[#efefef] hover:bg-[#1e1e1e]/60 transition-colors duration-125 ease-in-out rounded-[4px]">
                                   <Star size={14} />
                              </button>
                         </span>
                         <div className="w-[.5px] h-3 bg-[#1e1e1e]" />
                         <span className="contents">
                              <button type="button" className="min-w-[24px] min-h-[24px] flex items-center justify-center text-gray-500 hover:text-[#efefef] hover:bg-[#1e1e1e]/60 transition-colors duration-125 ease-in-out rounded-[4px]">
                                   <BarChart2 size={14} />
                              </button>
                         </span>
                         <div className="w-[.5px] h-3 bg-[#1e1e1e]" />
                    </div>
               </div>

      {/* MAIN HEADER (same structure as Middle) */}
      <div className="px-6 py-[8px] flex flex-col md:flex-row items-start md:items-center justify-between  relative">
                    <div className="flex-1 flex items-center gap-3">
                         <span className="text-textPrimary text-[20px] font-medium">Pulse</span>
                         <div className="flex items-center gap-1">
                              <span className="contents">
                                   <button type="button" className="
                  relative flex items-center justify-center
                  w-[32px] h-[32px] rounded-full
                  transition-all duration-150
                  bg-primaryStroke/60 scale-110" aria-label="Switch to Solana">
                                        <Image alt="SOL" width={20} height={20} src="https://axiom.trade/images/sol-fill.svg?dpl=dpl_77Sc7pHV5MyhZhvNGEKsxYJnTt1y" />
                                   </button></span>
                              <span className="contents">
                                   <button type="button" className="
                  relative flex items-center justify-center
                  w-[32px] h-[32px] rounded-full
                  transition-all duration-150
                  hover:bg-primaryStroke/30 opacity-60 hover:opacity-100
                " aria-label="Switch to BNB">
                                        <Image alt="BNB" width={20} height={20} className="grayscale-[0.3]" src="https://axiom.trade/images/bnb-fill.svg?dpl=dpl_77Sc7pHV5MyhZhvNGEKsxYJnTt1y" /></button></span></div></div>

                      <div className="flex flex-row gap-4 items-center">
                         <button className="text-gray-200 hover:text-white transition-colors">
                              <HelpCircle size={18} />
                         </button>

                         {/* DISPLAY DROPDOWN */}
                         <div className="relative">
                              <button
                                   onClick={() => toggleMenu('display')}
                                   className={`h-9 px-3 flex items-center gap-2 rounded-lg border transition-all ${activeMenu === 'display' ? 'bg-[#1e1e1e] border-gray-500' : 'bg-[#111114] border-[#1e1e1e] hover:bg-[#1e1e1e]'
                                        }`}
                              >
                                   <List size={16} className="text-gray-200" />
                                   <span className="text-[13px] font-bold text-white">Display</span>
                                   <ChevronDown size={14} className={`text-gray-200 transition-transform ${activeMenu === 'display' ? 'rotate-180' : ''}`} />
                              </button>

                              {activeMenu === 'display' && (
                                   <div className="absolute top-full mt-2 right-0 w-[300px] bg-[#111114] border border-[#1e1e1e] rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.6)] z-[50] p-4 animate-in fade-in slide-in-from-top-2 duration-150">
                                        <div className="space-y-4">
                                             <div className="space-y-2">
                                                  <div className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">Metrics</div>
                                                  <div className="grid grid-cols-2 gap-2">
                                                       <button className="h-10 border border-[#1e1e1e] rounded-lg bg-[#0a0a0c] text-[11px] flex flex-col items-center justify-center hover:bg-[#1e1e1e] transition-colors">
                                                            <span className="font-bold">MC 77K</span>
                                                            <span className="text-gray-500">Small</span>
                                                       </button>
                                                       <button className="h-10 border border-[#4e6ef2] bg-[#4e6ef2]/10 rounded-lg text-[11px] flex flex-col items-center justify-center shadow-[0_0_15px_rgba(78,110,242,0.15)]">
                                                            <span className="font-bold text-white">MC 77K</span>
                                                            <span className="text-[#4e6ef2] font-bold">Large</span>
                                                       </button>
                                                  </div>
                                             </div>
                                             <div className="space-y-2">
                                                  <div className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">Quick Buy</div>
                                                  <div className="grid grid-cols-4 gap-1.5">
                                                       {['Small', 'Large', 'Mega', 'Ultra'].map((t, i) => (
                                                            <button key={t} className={`h-11 rounded-lg border text-[10px] font-bold flex flex-col items-center justify-center transition-all ${i === 0 ? 'bg-[#4e6ef2] border-[#4e6ef2] text-white' : 'bg-[#1e1e1e] border-[#2a2a2a] text-gray-500 hover:text-gray-300'}`}>
                                                                 <Zap size={12} className="mb-0.5" /> {t}
                                                            </button>
                                                       ))}
                                                  </div>
                                             </div>
                                             <div className="h-10 bg-[#1e1e1e] rounded-lg border border-[#2a2a2a] flex items-center px-3 gap-2 text-gray-300 font-bold text-[12px] cursor-pointer hover:bg-[#2a2a2a] transition-colors"><Sparkles size={14} className="text-[#f0b90b]" /> Grey</div>
                                             <div className="flex gap-4 border-b border-[#1e1e1e] pt-2">
                                                  {['Layout', 'Metrics', 'Row', 'Extras'].map((tab, i) => (
                                                       <span key={tab} className={`pb-2 text-[11px] font-bold uppercase tracking-widest cursor-pointer transition-colors ${i === 0 ? 'text-white border-b border-white' : 'text-gray-500 hover:text-gray-300'}`}>{tab}</span>
                                                  ))}
                                             </div>
                                             <div className="space-y-3 pt-2">
                                                  {[
                                                       { label: 'Show Search Bar', icon: <SearchIcon size={14} /> },
                                                       { label: 'No Decimals', icon: <Hash size={14} /> },
                                                       { label: 'Show Hidden Tokens', icon: <Eye size={14} /> },
                                                       { label: 'Unhide on Migrated', icon: <Eye size={14} /> },
                                                       { label: 'Circle Images', icon: <Circle size={14} /> },
                                                       { label: 'Progress Bar', icon: <RotateCcw size={14} /> }
                                                  ].map(item => (
                                                       <div key={item.label} className="flex items-center gap-3 text-[13px] font-medium text-gray-300 hover:text-white cursor-pointer group transition-colors">
                                                            <div className="text-gray-500 group-hover:text-[#4e6ef2] transition-colors">{item.icon}</div>
                                                            <span className="flex-1 tracking-tight">{item.label}</span>
                                                            <div className="w-4 h-4 border border-[#2a2a2a] rounded flex items-center justify-center bg-[#050505] group-hover:border-[#4e6ef2] transition-colors"><Check size={10} className="text-[#4e6ef2] opacity-0 group-hover:opacity-100 transition-opacity" /></div>
                                                       </div>
                                                  ))}
                                             </div>
                                        </div>
                                   </div>
                              )}
                         </div>

                         {/* TOOLBAR ICONS - Utility Section */}
                         <div className="flex items-center gap-4 text-gray-200">
                              <div className="relative flex items-center justify-center mx-2">
                                   <Tooltip content="Blacklist">
                                        <Bookmark onClick={() => setActiveModal('blacklist')} size={18} className="hover:text-white cursor-pointer transition-colors" />
                                   </Tooltip>
                              </div>
                              <div className="relative flex items-center justify-center mx-2">
                                   <Tooltip content="Hotkeys">
                                        <Keyboard onClick={() => setActiveModal('hotkeys')} size={18} className="hover:text-white cursor-pointer transition-colors" />
                                   </Tooltip>
                              </div>
                              <div className="relative flex items-center justify-center mx-2">
                                   <Tooltip content="Sound Alerts">
                                        <Volume2 onClick={() => setActiveModal('alerts')} size={18} className="hover:text-white cursor-pointer transition-colors" />
                                   </Tooltip>
                              </div>
                              <div className="relative flex items-center justify-center mx-2">
                                   <Tooltip content="Snipe Settings">
                                        <div onClick={() => setActiveModal('snipe')} className="relative flex items-center cursor-pointer group">
                                             <Target size={18} className="group-hover:text-white transition-colors" />
                                             <Settings size={10} className="absolute -bottom-1 -right-1 group-hover:text-white transition-colors" />
                                        </div>
                                   </Tooltip>
                              </div>
                         </div>

                         {/* WALLET DROPDOWN - Sub-header Style */}
                         <div className="relative ml-1">
                              <div
                                   onClick={() => toggleMenu('wallet_pulse')}
                                   className={`flex items-center gap-2 px-3 h-9 border rounded-full transition-all cursor-pointer bg-[#0a0a0c] border-[#1e1e1e] hover:border-[#3b82f6] ${activeMenu === 'wallet_pulse' ? 'border-gray-500' : ''
                                        }`}
                              >
                                   <Wallet size={14} className="text-gray-400" />
                                   <span className="text-[13px] font-bold text-white">1</span>
                                   <div className="w-[1px] h-3 bg-[#1e1e1e]" />
                                   <div className="w-4 h-4 bg-gradient-to-tr from-[#9945FF] to-[#14F195] rounded-full" />
                                   <span className="text-[13px] font-bold text-white">0</span>
                                   <ChevronDown size={14} className={`text-gray-200 transition-transform ${activeMenu === 'wallet_pulse' ? 'rotate-180' : ''}`} />
                              </div>

                              {activeMenu === 'wallet_pulse' && (
                                   <div className="absolute top-full mt-2 right-0 w-[340px] bg-[#0a0a0c] border border-[#1e1e1e] rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.6)] z-[50] animate-in fade-in slide-in-from-top-2 duration-150 p-3">
                                        <div className="flex items-center justify-between mb-3 px-1">
                                             <div className="flex gap-2">
                                                  <button className="px-3 py-1.5 bg-[#1e1e1e] hover:bg-[#2a2a2a] rounded-full text-[11px] font-bold text-white transition-colors">Unselect All</button>
                                                  <button className="px-3 py-1.5 bg-[#1e1e1e]/50 hover:bg-[#1e1e1e] rounded-full text-[11px] font-bold text-gray-500 transition-colors">Select All with Balance</button>
                                             </div>
                                             <Settings size={14} className="text-gray-600 hover:text-white cursor-pointer transition-colors" />
                                        </div>
                                        <div className="p-3 bg-[#111114] border border-[#1e1e1e] rounded-xl group hover:border-[#4e6ef2]/50 transition-colors">
                                             <div className="flex items-start justify-between">
                                                  <div className="flex gap-3">
                                                       <div className="mt-1 w-4 h-4 rounded border-2 border-orange-500 bg-orange-500 flex items-center justify-center shadow-[0_0_10px_rgba(249,115,22,0.2)]"><div className="w-2 h-2 bg-black rounded-[1px]" /></div>
                                                       <div>
                                                            <div className="text-[14px] font-bold text-orange-500">Axiom Main</div>
                                                            <div className="flex items-center gap-2 mt-1">
                                                                 <span className="text-[11px] text-gray-500 flex items-center gap-1 font-bold"><Zap size={10} className="text-orange-500" /> Off</span>
                                                                 <span className="text-[11px] text-gray-500 flex items-center gap-1 font-bold">DoBUy <X size={10} className="text-red-500" /></span>
                                                            </div>
                                                       </div>
                                                  </div>
                                                  <div className="flex flex-col items-end gap-2">
                                                       <div className="px-2 py-1 bg-[#1e1e1e] border border-[#2a2a2a] rounded flex items-center gap-2 text-[13px] font-bold text-white">
                                                            <div className="w-3.5 h-3.5 bg-gradient-to-tr from-[#9945FF] to-[#14F195] rounded-full" /> 0
                                                       </div>
                                                       <div className="w-12 h-6 bg-[#1e1e1e] border border-[#2a2a2a] rounded-full relative cursor-pointer"><div className="absolute left-1 top-1 w-3.5 h-3.5 bg-gray-600 rounded-full" /><span className="absolute right-1.5 top-1.5 text-[8px] font-bold text-gray-400">0</span></div>
                                                  </div>
                                             </div>
                                        </div>
                                        <button className="w-full mt-3 p-3 border-t border-[#1e1e1e] flex items-center gap-3 text-gray-500 hover:text-white cursor-pointer transition-all font-bold text-[13px] group">
                                             <div className="w-5 h-5 flex items-center justify-center rounded-full bg-[#1e1e1e] group-hover:bg-[#4e6ef2] group-hover:text-white transition-colors text-[18px]">+</div>
                                             Add Wallet
                                        </button>
                                   </div>
                              )}
                         </div>
                    </div>
                </div>
      {/* MODALS */}
      <BlacklistModal isOpen={activeModal === 'blacklist'} onClose={() => setActiveModal(null)} />
      <HotkeysModal isOpen={activeModal === 'hotkeys'} onClose={() => setActiveModal(null)} />
      <AlertsModal isOpen={activeModal === 'alerts'} onClose={() => setActiveModal(null)} />
      <SnipeSettingsModal isOpen={activeModal === 'snipe'} onClose={() => setActiveModal(null)} />
    </section>
  );
}
