'use client';

import { useState } from 'react';

import { Bell, ChevronDown } from 'lucide-react';

import PreviewModeSwitcher from '../ui/PreviewModeSwitcher';

export default function Header() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <nav className="fixed top-3 right-1 left-1 z-[1000] flex justify-center px-3">
      <div
        className={`
          relative overflow-hidden
          rounded-2xl bg-white/50
          px-3 py-2 shadow-lg backdrop-blur-md
          transition-all duration-300 ease-in-out
          w-[240px]
        `}
      >
        <div className="flex items-center justify-between gap-5">
          <Bell size={20} className="text-white" />

          <span className="font-medium text-white">Notifications</span>

          <button
            onClick={() => setIsExpanded((p) => !p)}
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white p-1"
          >
            <ChevronDown
              size={20}
              className={`text-black transition-transform duration-300 ease-in-out ${
                isExpanded ? 'rotate-180' : 'rotate-0'
              }`}
            />
          </button>
        </div>

        <div
          className={`
            grid transition-all duration-300 ease-in-out
            ${
              isExpanded
                ? 'mt-4 grid-rows-[1fr] opacity-100'
                : 'mt-0 grid-rows-[0fr] opacity-0'
            }
          `}
        >
          <div className="overflow-hidden">
            <div className="border-t border-white/10 pt-4 ">
              <PreviewModeSwitcher />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
