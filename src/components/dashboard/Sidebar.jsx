'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    Image,
    Mail,
    FileText,
    Users,
    LogOut,
    Settings
} from 'lucide-react';

const sidebarItems = [
    { icon: LayoutDashboard, label: 'Tableau de bord', href: '/admin-dashboard' },
    { icon: FileText, label: 'Actualités', href: '/admin-dashboard/news' },
    { icon: Image, label: 'Galerie', href: '/admin-dashboard/gallery' },
    { icon: Mail, label: 'Messages', href: '/admin-dashboard/messages' },
    { icon: Users, label: 'Utilisateurs', href: '/admin-dashboard/users' },
    { icon: Settings, label: 'Paramètres', href: '/admin-dashboard/settings' },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-900 text-white flex flex-col border-r border-slate-800 z-50">
            {/* Logo Area */}
            <div className="p-6 border-b border-slate-800 flex items-center gap-3">
                <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center font-bold text-slate-900">
                    U
                </div>
                <span className="font-bold text-xl tracking-wide">UMG <span className="text-amber-500 text-sm">Admin</span></span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                {sidebarItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${isActive
                                    ? 'bg-amber-500 text-slate-900 font-bold shadow-lg shadow-amber-500/20'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                        >
                            <Icon size={20} className={isActive ? 'text-slate-900' : 'text-slate-500 group-hover:text-amber-500'} />
                            <span>{item.label}</span>
                            {isActive && (
                                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-slate-900" />
                            )}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-slate-800">
                <div className="bg-slate-800/50 rounded-xl p-4 mb-4">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center font-bold text-xs text-slate-900">
                            AD
                        </div>
                        <div>
                            <div className="text-sm font-bold text-white">Admin</div>
                            <div className="text-xs text-slate-500">Gestionnaire</div>
                        </div>
                    </div>
                </div>

                <button className="flex items-center gap-3 px-4 py-2 w-full text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors text-sm font-medium">
                    <LogOut size={18} />
                    <span>Déconnexion</span>
                </button>
            </div>
        </aside>
    );
}
