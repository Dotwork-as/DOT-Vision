'use client';

import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Wallet, Activity, Settings } from 'lucide-react';

const items = [
  { href: '/dashboard', icon: LayoutDashboard, color: 'bg-background' },
  { href: '/wallets', icon: Wallet, color: 'bg-primary' },
  { href: '/activity', icon: Activity, color: 'bg-info' },
  { href: '/settings', icon: Settings, color: 'bg-error' },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
      <div className="flex items-center gap-2 rounded-2xl px-3 py-3 backdrop-blur-md shadow-lg bg-white/10 max-h-[84px]">
        {items.map(({ href, icon: Icon, color }) => {
          const isActive = pathname.startsWith(href);

          return (
            <button
              key={href}
              onClick={() => router.push(href)}
              className={`
                flex h-15 w-15 items-center justify-center rounded-xl
                transition-all duration-200 text-white
                hover:w-20 hover:h-20 hover:m-[5px]
                ${color}
                ${isActive ? 'brightness-130 scale-105' : ''}
              `}
            >
              <Icon size={20} />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
