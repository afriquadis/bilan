'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, MessageCircle, ShoppingCart, User } from 'lucide-react';
// Bottom navigation is now rendered globally in Layout for all pages

type AppShellProps = {
	children: React.ReactNode;
	showHeader?: boolean;
};

const NAV_ITEMS = [
	{ name: 'Accueil', href: '/dashboard', icon: Home },
	{ name: 'Diagnostic', href: '/diagnostic', icon: Search },
	{ name: 'Docteur AFRIQUADIS', href: '/consultation', icon: MessageCircle },
	{ name: 'Produits', href: '/pharmacie', icon: ShoppingCart },
	{ name: 'Compte', href: '/account', icon: User }
];

export default function AppShell({ children, showHeader = false }: AppShellProps) {
	const pathname = usePathname();

    return (
        <div className="min-h-screen app-surface-bg text-neutral-900 dark:text-neutral-100">
			{/* Desktop layout: side navigation */}
			<div className="hidden md:grid grid-cols-[240px_1fr] min-h-screen">
                <aside className="border-r border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/70 backdrop-blur-xl">
					<div className="px-4 py-5 border-b border-neutral-200/60 dark:border-neutral-800/60">
						<Link href="/dashboard" className="flex items-center gap-2">
							<img src="/logo/afriquadis-logo.jpeg" alt="AFRIQUADIS" className="h-8 w-auto rounded" />
							<span className="font-semibold">AFRIQUADIS</span>
						</Link>
					</div>
					<nav className="p-3 space-y-1">
						{NAV_ITEMS.map((item) => {
							const isActive = pathname === item.href;
							const Icon = item.icon;
							return (
								<Link
									key={item.href}
									href={item.href}
									className={`flex items-center gap-3 px-3 py-2 rounded-xl md3-touch-target transition-all ${
										isActive ? 'md3-state-active shadow-sm' : 'md3-state-hover text-neutral-600 dark:text-neutral-300'
									}`}
								>
									<Icon className="w-5 h-5" />
									<span className="text-sm font-medium">{item.name}</span>
								</Link>
							);
						})}
					</nav>
				</aside>
                <main className="relative min-h-screen">
					{showHeader && (
						<header className="sticky top-0 z-20 bg-white/80 dark:bg-neutral-900/70 backdrop-blur-xl border-b border-neutral-200/60 dark:border-neutral-800/60">
							<div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
								<h1 className="text-base font-semibold">Tableau de bord</h1>
							</div>
						</header>
					)}
                    <div className="max-w-7xl mx-auto p-4 lg:p-6 page-transition">
						{children}
					</div>
				</main>
			</div>

		{/* Mobile layout: content only (bottom nav handled globally in Layout) */}
		<div className="md:hidden min-h-screen">
			<div className="max-w-7xl mx-auto p-3 page-transition">
				{children}
			</div>
		</div>
		</div>
	);
}


