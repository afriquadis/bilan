"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  HomeIcon, 
  MagnifyingGlassIcon, 
  ChatBubbleLeftRightIcon,
  ShoppingCartIcon,
  UserIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';

const BottomNavigation = () => {
  const pathname = usePathname();

  const navigation = [
    { name: 'Accueil', href: '/dashboard', icon: HomeIcon },
    { name: 'Diagnostic', href: '/diagnostic', icon: MagnifyingGlassIcon },
    { name: 'Social', href: '/social', icon: UserGroupIcon },
    { name: 'Mes Commandes', href: '/pharmacie', icon: ShoppingCartIcon },
    { name: 'Compte', href: '/account', icon: UserIcon },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-xl border-t border-orange-200 shadow-2xl">
      <div className="flex justify-around items-center h-20 px-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`relative flex flex-col items-center justify-center flex-1 py-3 px-2 transition-all duration-300 rounded-xl ${
                isActive
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500'
                  : 'text-gray-500 hover:text-orange-500'
              }`}
            >
              <div className={`p-2 rounded-xl transition-all duration-300 ${
                isActive ? 'bg-gradient-to-r from-orange-100 to-blue-100' : ''
              }`}>
                <Icon className={`w-6 h-6 mb-1 transition-all duration-300 ${
                  isActive ? 'scale-110' : 'scale-100'
                }`} />
              </div>
              <span className={`text-xs font-medium transition-all duration-300 ${
                isActive ? 'font-semibold' : 'font-normal'
              }`}>
                {item.name}
              </span>
              
              {/* Indicateur actif */}
              {isActive && (
                <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-6 h-1 bg-gradient-to-r from-orange-500 to-blue-500 rounded-full"></div>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavigation;