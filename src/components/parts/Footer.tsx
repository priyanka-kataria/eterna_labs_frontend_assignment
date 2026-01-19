
// import React, { memo } from 'react';

// const NavItem = ({ label, icon, active = false, badge = false, badgeColor = "bg-[#ff4662]" }: { 
//   label: string; 
//   icon: string; 
//   active?: boolean; 
//   badge?: boolean;
//   badgeColor?: string;
// }) => (
//   <button className={`
//     group relative flex flex-row gap-[4px] h-[24px] px-[8px] justify-start items-center rounded-[4px] cursor-pointer transition-all duration-125
//     ${active 
//       ? 'border-[#1e1e1e] border-[1px] bg-[#1e1e1e]/60 hover:bg-[#1e1e1e]/90' 
//       : 'hover:border-transparent border-[1px] border-transparent hover:bg-[#1e1e1e]/40'
//     }
//   `}>
//     {badge && (
//       <div className={`border-[1px] border-solid border-[#050505] absolute top-[-1px] right-[-3px] w-[7px] h-[7px] ${badgeColor} rounded-full`}></div>
//     )}
//     <i className={`text-[16px] ${icon} ${active ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'}`}></i>
//     <span className={`text-[12px] leading-[16px] font-medium text-nowrap ${active ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
//       {label}
//     </span>
//   </button>
// );

// const PriceTicker = ({ symbol, price, color, icon }: { symbol: string; price: string; color: string; icon: string }) => (
//   <button className={`flex flex-row flex-shrink-0 h-[24px] px-[0px] gap-[4px] justify-start items-center hover:brightness-110 transition-all duration-125 ease-in-out`} style={{ color }}>
//     <img alt={symbol} src={icon} className="w-4 h-4" />
//     <span className="text-[12px] font-normal">{price}</span>
//   </button>
// );

// export const Footer = memo(() => {
//   return (
//       <footer className="h-[30px] bg-[#050505] border-t border-[#1e1e1e] flex items-center shrink-0 z-[1000] select-none">
//       <div className="flex overflow-x-auto overflow-y-hidden [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] flex-row justify-between w-full h-full px-[24px] gap-[16px] items-center min-w-0">

//         {/* Left Section */}
//         <div className="flex flex-row flex-shrink-0 gap-[8px] justify-start items-center">
//           <span className="contents">
//             <button className="text-[#4e6ef2] bg-[#4e6ef2]/20 flex flex-row h-[22px] px-[5px] gap-[4px] justify-start items-center rounded-[4px] hover:bg-[#4e6ef2]/25 transition-colors duration-[150ms] ease-in-out cursor-pointer">
//               <i className="ri-list-settings-line text-[16px]"></i>
//               <span className="text-[12px] font-semibold">PRESET 2</span>
//             </button>
//           </span>

//           <div className="relative flex">
//             <div data-state="closed" className="w-full">
//               <span className="contents">
//                 <button className="group/wallets border border-[#1e1e1e] flex flex-row h-[24px] pl-[8px] pr-[5px] gap-[6px] justify-start items-center rounded-full hover:bg-[#1e1e1e]/60 transition-colors duration-[125ms] ease-in-out cursor-pointer">
//                   <div className="flex flex-row gap-[4px] justify-start items-center">
//                     <i className="ri-wallet-line text-[14px] text-[#666666] group-hover/wallets:text-[#999999] transition-colors duration-[125ms] ease-in-out"></i>
//                     <span className="text-[12px] group-hover/wallets:text-[#999999] font-medium text-[#999999] transition-colors duration-[125ms] ease-in-out">1</span>
//                   </div>
//                   <div className="flex flex-row gap-[4px] justify-start items-center">
//                     <img alt="SOL" loading="lazy" width="14" height="14" decoding="async" src="https://axiom.trade/images/sol-fill.svg" />
//                     <span className="text-[12px] font-medium text-[#999999]"><span>0</span></span>
//                   </div>
//                   <i className="ri-arrow-down-s-line text-[14px] text-[#999999] group-hover:text-white transition-colors duration-150 ease-in-out cursor-pointer"></i>
//                 </button>
//               </span>
//             </div>
//           </div>

//           <div className="w-[1px] h-[20px] bg-[#1e1e1e] flex-shrink-0"></div>

//           <div className="flex flex-row gap-[8px] justify-start items-center">
//             <span className="contents">
//               <button className="-mr-[4px] min-w-[24px] min-h-[24px] flex items-center justify-center text-[#666666] hover:text-[#999999] hover:bg-[#1e1e1e]/40 transition-colors duration-125 ease-in-out rounded-[4px]">
//                 <i className="ri-settings-3-line text-[14px]"></i>
//               </button>
//             </span>

//             {[
//               { label: 'Wallet', icon: 'ri-wallet-3-line', badge: true },
//               { label: 'Social', icon: 'ri-twitter-x-line', badge: true },
//               { label: 'Discover', icon: 'ri-compass-3-line', badge: true },
//               { label: 'Pulse', icon: 'ri-pulse-line', badge: true, active: true },
//               { label: 'PnL', icon: 'ri-bar-chart-line', active: true },
//               { label: 'Alpha', icon: 'ri-base-station-line' },
//             ].map((item) => (
//               <span key={item.label} className="contents">
//                 <button className={`
//                   group relative flex flex-row gap-[4px] h-[20px] px-[4px] justify-start items-center rounded-[4px] cursor-pointer transition-all duration-125
//                   ${item.active 
//                     ? 'border-[#1e1e1e] border-[1px] bg-[#1e1e1e]/60 hover:bg-[#1e1e1e]/90' 
//                     : 'hover:border-transparent border-[1px] border-transparent hover:bg-[#1e1e1e]/60'
//                   }
//                 `}>
//                   {item.badge && (
//                     <div className="border-[1px] border-solid border-[#050505] absolute top-[-1px] right-[-3px] w-[7px] h-[7px] bg-[#ff4662] rounded-full"></div>
//                   )}
//                   <i className={`text-[14px] ${item.icon} ${item.active ? 'text-[#999999]' : 'text-[#666666] group-hover:text-[#999999]'}`}></i>
//                   <span className="text-[#999999] text-[12px] leading-[16px] font-medium text-nowrap">{item.label}</span>
//                 </button>
//               </span>
//             ))}
//           </div>

//           <div className="hidden lg:flex w-[1px] h-[20px] bg-[#1e1e1e] flex-shrink-0"></div>

//           <span className="contents">
//             <button type="button" className="hidden lg:flex flex-row h-[24px] px-[0px] gap-[4px] justify-start items-center hover:brightness-110 transition-all duration-125 ease-in-out">
//               <div className="relative">
//                 <div className="relative flex flex-row h-[20px] px-[4px] gap-[4px] justify-start items-center rounded-full opacity-30" style={{ background: 'linear-gradient(to right, rgb(255, 70, 98) 0%, rgb(75, 188, 207) 50%, rgb(83, 211, 142) 100%)', width: '40px' }}></div>
//                 <div className="absolute inset-[2px] bg-[#050505] rounded-full flex gap-[0px] justify-center items-center">
//                   <img alt="Virtual Curve" loading="lazy" width="11" height="11" src="https://axiom.trade/images/virtual-curve.svg" />
//                   <img alt="LaunchLab" loading="lazy" width="11" height="11" src="https://axiom.trade/images/launchlab.svg" />
//                   <img alt="Pump" loading="lazy" width="11" height="11" src="https://axiom.trade/images/pump.svg" />
//                 </div>
//               </div>
//             </button>
//           </span>

//           <div className="hidden lg:flex w-[1px] h-[20px] bg-[#1e1e1e] flex-shrink-0"></div>

//           <div className="flex flex-1 flex-row w-full gap-[8px] justify-start items-center">
//             <span className="contents">
//               <button className="text-[#F7931A] hidden 2xl:flex flex-row flex-shrink-0 h-[24px] px-[0px] gap-[4px] justify-start items-center hover:brightness-110 transition-all">
//                 <img alt="BTC" loading="lazy" width="16" height="16" src="https://axiom.trade/images/btc-fill.svg" />
//                 <span className="text-[12px] font-normal">$93.0K</span>
//               </button>
//             </span>
//             <span className="contents">
//               <button className="text-[#497493] hidden 2xl:flex flex-row flex-shrink-0 h-[24px] px-[0px] gap-[2px] justify-start items-center hover:brightness-110 transition-all">
//                 <img alt="ETH" loading="lazy" width="16" height="16" src="https://axiom.trade/images/eth-fill.svg" />
//                 <span className="text-[12px] font-normal">$3207</span>
//               </button>
//             </span>
//             <span className="contents">
//               <button className="text-[#14F195] hidden lg:flex flex-row flex-shrink-0 h-[24px] px-[0px] gap-[4px] justify-start items-center hover:brightness-110 transition-all">
//                 <img alt="SOL" loading="lazy" width="16" height="16" src="https://axiom.trade/images/sol-fill.svg" />
//                 <span className="text-[12px] font-normal">$133.68</span>
//               </button>
//             </span>
//           </div>
//         </div>

//         {/* Right Section */}
//         <div className="flex flex-row flex-shrink-0 gap-[8px] justify-end items-center">
//           <div className="h-[14px] w-[24px] bg-[#1e1e1e]/50 animate-pulse rounded"></div>
//           <div className="hidden 2xl:flex flex-row gap-[4px] justify-start items-center">
//             <div className="h-[14px] w-[24px] bg-[#1e1e1e]/50 animate-pulse rounded"></div>
//           </div>
//           <div className="hidden 2xl:flex flex-row gap-[4px] justify-start items-center">
//             <div className="h-[14px] w-[24px] bg-[#1e1e1e]/50 animate-pulse rounded"></div>
//           </div>
//           <div className="hidden 2xl:w-[1px] h-[20px] bg-[#1e1e1e] flex-shrink-0"></div>

//           <div className="flex flex-row h-[22px] xl:px-[8px] gap-[4px] justify-start items-center rounded-[4px] text-[#ff4662] xl:bg-[#ff4662]/20">

//             <span className="hidden xl:flex text-[12px] font-medium">Disconnected</span>
//           </div>

//           <div className="relative flex">
//             <div data-state="closed" className="w-full">
//               <button className="flex items-center gap-1 px-2 h-[24px] text-[10px] font-medium rounded hover:bg-[#1e1e1e]/40 text-[#999999] transition-colors duration-150">
//                 <span>GLOBAL</span>
//                 <i className="ri-arrow-down-s-line text-[14px]"></i>
//               </button>
//             </div>
//           </div>

//           <div className="w-[1px] h-[20px] bg-[#1e1e1e] flex-shrink-0"></div>

//           <div className="text-[#999999] flex flex-row gap-[8px] justify-start items-center">
//             <span className="contents">
//               <button className="flex items-center justify-center w-[24px] h-[24px] rounded-[4px] transition-colors duration-150 ease-in-out text-[#999999] hover:bg-[#1e1e1e]/40">
//                 <i className="ri-layout-top-line text-[16px]"></i>
//               </button>
//             </span>
//             <span className="contents">
//               <button className="text-[12px] hover:bg-[#1e1e1e]/40 flex items-center gap-1 justify-center w-[24px] h-[24px] rounded-[4px] transition-colors duration-150 ease-in-out">
//                 <i className="ri-notification-3-line text-[16px]"></i>
//               </button>
//             </span>
//             <span className="contents">
//               <button className="text-[12px] hover:bg-[#1e1e1e]/40 flex items-center gap-1 justify-center w-[24px] h-[24px] rounded-[4px] transition-colors duration-150 ease-in-out">
//                 <i className="ri-palette-line text-[16px]"></i>
//               </button>
//             </span>
//           </div>

//           <div className="text-[#999999] flex flex-row gap-[8px] justify-start items-center">
//             <div className="hidden md:flex w-[1px] h-[20px] bg-[#1e1e1e] flex-shrink-0"></div>
//             <div className="hidden md:flex flex-row gap-[16px] justify-start items-center">
//               <span className="contents">
//                 <a href="https://discord.gg/axiomtrade" target="_blank" rel="noopener noreferrer" className="hover:opacity-80"><i className="ri-discord-fill text-[16px]"></i></a>
//               </span>
//               <span className="contents">
//                 <a href="https://x.com/axiomexchange" target="_blank" rel="noopener noreferrer" className="hover:opacity-80"><i className="ri-twitter-x-line text-[16px]"></i></a>
//               </span>
//             </div>
//             <a href="https://docs.axiom.trade/" target="_blank" rel="noopener noreferrer" className="hidden md:flex flex-row gap-[2px] h-[24px] px-[8px] justify-start items-center rounded-[4px] hover:bg-[#1e1e1e]/20 transition-colors">
//               <i className="ri-article-line text-[16px]"></i>
//               <span className="hidden lg:flex text-[12px] font-normal">Docs</span>
//             </a>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// });

// Footer.displayName = 'Footer';
'use client';

import Image from 'next/image';
import {
     Wallet,
     Settings,
     BarChart2,
     Compass,
     TrendingUp,
     Bell,
     Palette,
     Layout,
     Atom,
     Zap,
     Activity,
     RadioTower,
     Twitter,
} from 'lucide-react';
import { Tooltip } from '@/components/atoms/Tooltip';

export default function Footer() {
     return (
          <footer className="w-full h-[40px] bg-[#050505] border-t border-[#1e1e1e]">
               <div
                    className="
          flex h-full items-center gap-4 px-6
          overflow-x-auto overflow-y-hidden
          scrollbar-none
          whitespace-nowrap
        "
               >
                    {/* LEFT CONTROLS */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                         <button className="h-[24px] px-2 text-[12px] font-semibold rounded bg-[#4e6ef2]/20 text-[#4e6ef2] hover:bg-[#4e6ef2]/30">
                              PRESET 2
                         </button>

                         {/* Wallet pill */}
                         <button className="flex items-center gap-2 h-[24px] px-2 rounded-full border border-[#1e1e1e] hover:bg-[#1e1e1e]">
                              <Wallet size={14} className="text-gray-400" />
                              <span className="text-[12px] text-gray-300">1</span>
                              <Image src="/images/sol-fill.svg" alt="SOL" width={14} height={14} />
                              <span className="text-[12px] text-gray-300">0</span>
                         </button>
                    </div>

                    <Divider />

                    {/* NAV SHORTCUTS */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                         <FooterButton icon={<Wallet size={13} />} label="Wallet" />
                         <FooterButton icon={<Twitter size={13} />} label="Social" />
                         <FooterButton icon={<Compass size={13} />} label="Discover" />
                         <FooterButton icon={<Activity size={13} />} label="Pulse" />
                         <FooterButton icon={<BarChart2 size={13} />} label="PnL" />
                         <FooterButton icon={<RadioTower size={13} />} label="Alpha" />
                    </div>

                    <Divider />



                    <div className="flex-1" />

                    {/* STATUS */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                         <div className="flex items-center gap-2 px-2 h-[24px] rounded bg-[#14f195]/20">
                              <span className="w-2 h-2 rounded-full bg-[#14f195]" />
                              <span className="text-[12px] text-[#14f195] hidden xl:block">
                                   Connection is stable
                              </span>
                         </div>

                         <Divider />

                         {/* RIGHT ICONS */}
                         <FooterIcon icon={<Layout size={16} />} />
                         <FooterIcon icon={<Bell size={16} />} />
                         <FooterIcon icon={<Palette size={16} />} />
                         <FooterIcon icon={<Settings size={16} />} />
                    </div>
               </div>
          </footer>
     );
}

/* ---------- SMALL COMPONENTS ---------- */

function Divider() {
     return <div className="w-px h-[20px] bg-[#1e1e1e] flex-shrink-0" />;
}

function FooterButton({
     icon,
     label,
}: {
     icon: React.ReactNode;
     label: string;
}) {
     return ( 
          <Tooltip content={label}      >
          <button className="flex items-center px-.5 gap-1 h-[20px]  rounded hover:bg-[#1e1e1e] text-gray-400 hover:text-gray-200 transition">
               {icon}
               <span className="text-[12px]">{label}</span>
               <div className="border-[1px] border-solid border-[#050505] relative top-[-4px] right-[0px] w-[7px] h-[7px] bg-[#ff4662] rounded-full"></div>
          </button>
          </Tooltip>
     );
}

function FooterIcon({ icon }: { icon: React.ReactNode }) {
     return (
          <button className="w-[24px] h-[24px] flex items-center justify-center rounded hover:bg-[#1e1e1e] text-gray-400 hover:text-gray-200 transition">
               {icon}
          </button>
     );
}

