'use client';

import Image from 'next/image';
import { UserButton } from '@clerk/nextjs';
import { useRouter, usePathname } from 'next/navigation';

export default function SideMenu() {
  const router = useRouter();
  const pathname = usePathname();

  const menuItems = [
    {
      icon: '/Image/Icon/humanizer-icon.svg',
      label: '',
      route: '/dashboard',
      alt: 'Humanizer',
      fontFamily: "'Noto Sans', sans-serif",
    },
    {
      icon: '/Image/Icon/dashboard-icon.png',
      label: 'Dashboard',
      route: '/dashboard',
      alt: 'Dashboard',
      fontFamily: "'Noto Sans', sans-serif",
    },
    {
      icon: '/Image/Icon/text.svg',
      label: 'Humanizer AI',
      route: '/dashboard/humanizer',
      alt: 'Humanizer AI',
      fontFamily: "'Josefin Sans', sans-serif",
    },
    {
      icon: '/Image/Icon/grammer.svg',
      label: 'Grammar',
      route: '/dashboard/grammar',
      alt: 'Grammar',
      fontFamily: "'Josefin Sans', sans-serif",
    },
    {
      icon: '/Image/Icon/detect.svg',
      label: 'AI Detector',
      route: '/dashboard/ai-detector',
      alt: 'AI Detector',
      fontFamily: "'Josefin Sans', sans-serif",
    },
    {
      icon: '/Image/Icon/paraphare.svg',
      label: 'Paraphrase',
      route: '/dashboard/paraphrase',
      alt: 'Paraphrase',
      fontFamily: "'Josefin Sans', sans-serif",
    },
  ];

  return (
    <div className="bg-white h-full flex flex-col items-center py-4 px-3 w-20">
      {/* Top Icons Section */}
      <div className="flex flex-col items-center gap-8 flex-1 pt-2">
        {menuItems.map((item, index) => {
          const isActive = pathname === item.route;
          return (
            <div
              key={index}
              onClick={() => router.push(item.route)}
              className={`flex flex-col items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity ${
                isActive ? 'opacity-100' : ''
              }`}
            >
              <div className="w-8 h-8 flex items-center justify-center">
                <Image
                  src={item.icon}
                  alt={item.alt}
                  width={32}
                  height={32}
                  className="object-contain"
                  unoptimized
                />
              </div>
              {item.label && (
                <span
                  className="text-[10px] text-gray-700 text-center leading-tight"
                  style={{ fontFamily: item.fontFamily }}
                >
                  {item.label}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Clerk Account Icon at Bottom Left */}
      <div className="flex flex-col items-center gap-1 pb-2">
        <UserButton afterSignOutUrl="/" />
      </div>
    </div>
  );
}


