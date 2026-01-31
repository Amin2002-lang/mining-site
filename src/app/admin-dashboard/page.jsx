'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Mail,
  Image,
  Users,
  ArrowUpRight,
  TrendingUp,
  Loader2
} from 'lucide-react';
import Link from 'next/link';
import { fetchWithAuth } from '../../utils/apiAuth';

export default function AdminDashboardPage() {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    news: 0,
    messages: 0,
    images: 0,
    users: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [newsRes, msgsRes, imgsRes, usersRes] = await Promise.all([
          fetchWithAuth('/api/news'),
          fetchWithAuth('/api/messages'),
          fetchWithAuth('/api/images'),
          fetchWithAuth('/api/users')
        ]);

        const news = await newsRes.json();
        const msgs = await msgsRes.json();
        const imgs = await imgsRes.json();
        const users = await usersRes.json();

        setStats({
          news: news.length || 0,
          messages: msgs.length || 0,
          images: imgs.length || 0,
          users: users.length || 0
        });
      } catch (error) {
        console.error("Erreur chargement stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      id: "news",
      title: "Actualités",
      count: stats.news,
      icon: FileText,
      textColor: "text-amber-600",
      bgLight: "bg-amber-50",
      link: "/admin-dashboard/news"
    },
    {
      id: "messages",
      title: "Messages",
      count: stats.messages,
      icon: Mail,
      textColor: "text-blue-600",
      bgLight: "bg-blue-50",
      link: "/admin-dashboard/messages"
    },
    {
      id: "images",
      title: "Galerie",
      count: stats.images,
      icon: Image,
      textColor: "text-emerald-600",
      bgLight: "bg-emerald-50",
      link: "/admin-dashboard/gallery"
    },
    {
      id: "users",
      title: "Utilisateurs",
      count: stats.users,
      icon: Users,
      textColor: "text-purple-600",
      bgLight: "bg-purple-50",
      link: "/admin-dashboard/users"
    }
  ];

  if (loading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 size={48} className="animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-amber-500/10 transform skew-x-12"></div>
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-black mb-2">Bienvenue sur le CMS UMG</h1>
            <p className="text-slate-300 text-lg">Gérez le contenu de votre site en temps réel.</p>
          </div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/10"
          >
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
            <span className="font-semibold">Système connecté</span>
          </motion.div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <Link href={stat.link} key={idx}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-14 h-14 rounded-2xl ${stat.bgLight} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={28} className={stat.textColor} />
                  </div>
                  <div className={`w-8 h-8 rounded-full ${stat.bgLight} flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity`}>
                    <ArrowUpRight size={16} className={stat.textColor} />
                  </div>
                </div>

                <h3 className="text-slate-500 font-medium uppercase tracking-wide text-xs mb-1">
                  {stat.title}
                </h3>
                <div className="text-4xl font-black text-slate-900">
                  {stat.count}
                </div>
              </motion.div>
            </Link>
          );
        })}
      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Actions Rapides</h3>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/admin-dashboard/gallery" className="flex flex-col items-center justify-center p-6 bg-slate-50 hover:bg-amber-50 border border-slate-100 hover:border-amber-200 rounded-xl transition-all group">
              <Image size={32} className="text-slate-400 group-hover:text-amber-500 mb-3 transition-colors" />
              <span className="font-bold text-slate-600 group-hover:text-amber-700">Ajouter Photo</span>
            </Link>
            <Link href="/admin-dashboard/news" className="flex flex-col items-center justify-center p-6 bg-slate-50 hover:bg-amber-50 border border-slate-100 hover:border-amber-200 rounded-xl transition-all group">
              <FileText size={32} className="text-slate-400 group-hover:text-amber-500 mb-3 transition-colors" />
              <span className="font-bold text-slate-600 group-hover:text-amber-700">Nouvelle Info</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
