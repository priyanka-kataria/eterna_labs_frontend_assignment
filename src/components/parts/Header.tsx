/**
 * Header Organism Component
 * Pixel-perfect Axiom-style header (scrollable nav, no menu)
 */

'use client';

import React, { memo } from 'react';
import Image from 'next/image';
import { cn } from '@/utilities/utils';
import { IconButton } from '@/components/atoms/IconButton';
import { Tooltip } from '@/components/atoms/Tooltip';
import {
  Search,
  Bell,
  Star,
  Settings,
  ChevronDown,
  Wallet,
} from 'lucide-react';

/* NAV ITEMS */
const navItems = [
  { label: 'Discover', href: '#', isActive: false },
  { label: 'Pulse', href: '#', isActive: true },
  { label: 'Trackers', href: '#', isActive: false },
  { label: 'Perpetuals', href: '#', isActive: false },
  { label: 'Yield', href: '#', isActive: false },
  { label: 'Vision', href: '#', isActive: false },
  { label: 'Portfolio', href: '#', isActive: false },
  { label: 'Rewards', href: '#', isActive: false },
];

export const Header = memo(function Header() {
  return (
    <header
      className={cn(
        'fixed top-0 left-0 w-full z-[1000]',
        'h-[64px] px-[16px] lg:px-[24px]',
        'bg-[#050505] border-b border-[#1e1e1e]',
        'flex items-center justify-between'
      )}
    >
      {/* LEFT SECTION */}
      <div className="flex items-center gap-[16px] min-w-0 flex-1">
        {/* LOGO */}
        <div className="flex items-center gap-1 flex-shrink-0">
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[36px] h-[36px] text-white"
          >
            <g clipPath="url(#clip0)">
              <path
                d="M24.1384 17.3876H11.8623L18.0001 7.00012L24.1384 17.3876Z"
                fill="currentColor"
              />
              <path
                d="M31 29.0003L5 29.0003L9.96764 20.5933L26.0324 20.5933L31 29.0003Z"
                fill="currentColor"
              />
            </g>
            <defs>
              <clipPath id="clip0">
                <rect width="26" height="22" fill="white" transform="translate(5 7)" />
              </clipPath>
            </defs>
          </svg>

          <span className="hidden 2xl:block text-white font-bold text-[18px] ml-1 tracking-tighter uppercase">
            Axiom
          </span>
        </div>

        {/* NAVIGATION — SCROLLABLE */}
        <div className="relative flex flex-1 min-w-0">
          <div className="flex flex-row gap-[6px] items-center overflow-x-auto no-scrollbar">
            {navItems.map((item) => (

              <a key={item.label} href={item.href}>
                
                <button
                  className={cn(
                    'flex h-[32px] px-[12px] items-center',
                    'rounded-full text-[14px] font-medium whitespace-nowrap',
                    'transition-all duration-200',
                    item.isActive
                      ? 'bg-[#4e6ef2]/10 text-[#4e6ef2]'
                      : 'text-white hover:bg-[#4e6ef2]/20 hover:text-[#4e6ef2]'
                  )}
                >
                  {item.label}
                </button>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
       {/* RIGHT ACTIONS SECTION */}
          <div className="flex flex-row gap-[8px] lg:gap-[12px] items-center">
            {/* Search Button */}
            <button className="w-[40px] h-[40px] flex items-center justify-center rounded-full bg-[#0a0a0c] border border-[#1e1e1e] hover:bg-[#1e1e1e] transition-colors">
              <Search size={18} className="text-white" />
            </button>

            {/* SOL Selector */}
            <button className="flex items-center gap-2 h-[36px] px-3 bg-[#0a0a0c] border border-[#14f195]/20 rounded-full hover:bg-[#14f195]/10 transition-colors">
              <Image className="w-4 h-4 rounded-sm" src="/images/sol-fill.svg" alt="Solana SOL token icon" width={16} height={16} />
              <span className="text-[14px] font-bold text-white uppercase tracking-tight">SOL</span>
              <ChevronDown size={14} className="text-white" />
            </button>

            {/* Deposit Button */}
            <button className="bg-[#4e6ef2] h-[36px] px-5 flex items-center justify-center rounded-full hover:bg-[#3b5bd9] transition-all active:scale-95 shadow-lg">
              <span className="text-[14px] font-bold text-white">Deposit</span>
            </button>

            {/* Utility Star & Bell */}
            <div className="flex items-center gap-2">
              <button className="w-[36px] h-[36px] flex items-center justify-center rounded-full bg-[#0a0a0c] border border-[#1e1e1e] hover:bg-[#1e1e1e] transition-colors">
                <Star size={18} className="text-white" />
              </button>
              <button className="w-[36px] h-[36px] flex items-center justify-center rounded-full bg-[#0a0a0c] border border-[#1e1e1e] hover:bg-[#1e1e1e] transition-colors">
                <Bell size={18} className="text-white" >
                </Bell></button>
            </div>

            {/* Wallet Pill Widget */}
            <div className="flex items-center gap-2 h-[36px] bg-[#111114] border border-[#1e1e1e] rounded-full px-3 hover:border-gray-600 transition-colors cursor-pointer group">
              <div className="flex items-center gap-1.5">
                <Wallet size={14} className="text-gray-400 group-hover:text-white" />
                <div className="flex items-center gap-1">
                  {/* <div className="w-3.5 h-3.5 bg-gradient-to-tr from-[#9945FF] to-[#14F195] rounded-full" /> */}
                  <Image height={16} width={16} className="  rounded-full" src="/images/sol-fill.svg" alt="solo"></Image>
                  <span className="text-[13px] font-bold text-white">0</span>
                </div>
              </div>
              <div className="w-[1px] h-3 bg-[#1e1e1e]" />
              <div className="flex items-center gap-1.5">
                <div className="relative">
                  <div className="w-3.5 h-3.5 bg-[#2775ca] rounded-full flex items-center justify-center text-[7px] text-white font-bold">S</div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-[#14f195] rounded-full border border-black" />
                </div>
                <span className="text-[13px] font-bold text-white">0</span>
                <ChevronDown size={14} className="text-gray-500" />
              </div>
            </div>

            {/* User Profile Widget */}
            <div className="flex items-center gap-2">
              <button className="w-[34px] h-[34px] relative rounded-full p-[1.5px] bg-gradient-to-tr from-[#14f195] to-[#4e6ef2] hover:scale-105 transition-transform">
                <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center relative overflow-hidden">
                  <span className="text-[11px] font-bold text-white z-10">83</span>
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#14f195]/20 to-[#4e6ef2]/20" />
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#14f195] rounded-full border-2 border-[#050505]" />
              </button>

              <button className="w-[34px] h-[34px] flex items-center justify-center rounded-full bg-[#0a0a0c] border border-[#1e1e1e] hover:bg-[#1e1e1e] transition-colors">
                <Settings size={18} className="text-gray-400" />
              </button>
            </div>

          </div>
    </header>
  );
});

Header.displayName = 'Header';
export default Header;
