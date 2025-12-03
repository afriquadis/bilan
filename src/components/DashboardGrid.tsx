'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, FileText, Users, ShoppingCart, MessageCircle, SquareKanban, User } from 'lucide-react';

type CardItem = {
    id: string;
    name: string;
    description: string;
    href: string;
    icon: React.ComponentType<{ className?: string }>;
    accent: string; // tailwind gradient classes
};

const ITEMS: CardItem[] = [
	{ id: 'diagnostic', name: 'Diagnostic IA', description: 'Analyse des symptômes', href: '/diagnostic', icon: Search, accent: 'from-orange-500 to-blue-500' },
	{ id: 'bilans', name: 'Mes Bilans', description: 'Historique complet', href: '/dashboard/bilans', icon: FileText, accent: 'from-emerald-500 to-teal-500' },
	{ id: 'social', name: 'Réseau Social', description: 'Communauté AFRIQUADIS', href: '/social', icon: Users, accent: 'from-blue-500 to-green-500' },
	{ id: 'pharmacie', name: 'Pharmacie', description: 'Produits de santé', href: '/pharmacie', icon: ShoppingCart, accent: 'from-green-500 to-emerald-500' },
	{ id: 'consultation', name: 'Docteur AFRIQUADIS', description: 'Chat et consultation', href: '/consultation', icon: MessageCircle, accent: 'from-orange-500 to-blue-500' },
	{ id: 'account', name: 'Mon Compte', description: 'Profil et paramètres', href: '/account', icon: User, accent: 'from-orange-500 to-blue-500' }
];

export default function DashboardGrid() {
    const router = useRouter();
    const handleNavigate = (href: string) => {
        // Fallback navigation in case an overlay blocks anchor clicks
        router.push(href);
    };

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {ITEMS.map((item) => {
                const Icon = item.icon as any;
                return (
                    <div key={item.id} className="contents">
                        <Link
                            href={item.href}
                            className="group md3-card md3-press transition-all focus:outline-none focus:ring-2 focus:ring-primary-400"
                            role="link"
                            aria-label={item.name}
                            onClick={(e) => {
                                // If for some reason the link does not navigate, force router push
                                // We still allow default navigation first
                                setTimeout(() => handleNavigate(item.href), 0);
                            }}
                        >
                            <div className="p-3 sm:p-4 flex flex-col gap-2">
                                <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-r ${item.accent} text-white flex items-center justify-center shadow-md ring-1 ring-white/40 dark:ring-black/30` }>
                                    <Icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="text-sm font-semibold leading-tight group-hover:text-neutral-900 dark:group-hover:text-neutral-100">{item.name}</h3>
                                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-snug line-clamp-2">{item.description}</p>
                                </div>
                            </div>
                        </Link>
                    </div>
                );
            })}
        </div>
    );
}


