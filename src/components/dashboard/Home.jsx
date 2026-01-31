import React from "react";
import { FileText, Mail, Image, Users, TrendingUp, ArrowUpRight } from "lucide-react";

export default function Home({
  newsCount,
  messagesCount,
  imagesCount,
  usersCount,
  onCardClick,
}) {
  const cards = [
    {
      id: "news",
      title: "Actualités",
      count: newsCount,
      icon: FileText,
      gradient: "from-amber-400 to-yellow-500",
      bgAccent: "bg-yellow-50",
      iconColor: "text-yellow-600",
      hoverShadow: "hover:shadow-yellow-200/50",
    },
    {
      id: "messages",
      title: "Messages",
      count: messagesCount,
      icon: Mail,
      gradient: "from-blue-400 to-blue-600",
      bgAccent: "bg-blue-50",
      iconColor: "text-blue-600",
      hoverShadow: "hover:shadow-blue-200/50",
    },
    {
      id: "images",
      title: "Galerie",
      count: imagesCount,
      icon: Image,
      gradient: "from-emerald-400 to-emerald-600",
      bgAccent: "bg-emerald-50",
      iconColor: "text-emerald-600",
      hoverShadow: "hover:shadow-emerald-200/50",
    },
    {
      id: "users",
      title: "Utilisateurs",
      count: usersCount,
      icon: Users,
      gradient: "from-purple-400 to-purple-600",
      bgAccent: "bg-purple-50",
      iconColor: "text-purple-600",
      hoverShadow: "hover:shadow-purple-200/50",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-amber-500 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Bienvenue dans votre tableau de bord</h1>
            <p className="text-yellow-50 text-lg">Voici un aperçu de vos données</p>
          </div>
          <div className="hidden md:flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
            <TrendingUp size={20} />
            <span className="font-semibold">Statistiques</span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              onClick={() => onCardClick(card.id)}
              className={`group relative cursor-pointer bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-2xl ${card.hoverShadow} hover:-translate-y-2`}
            >
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-32 h-32 opacity-5 overflow-hidden rounded-2xl">
                <Icon size={128} className="absolute -top-8 -right-8 text-gray-400" />
              </div>

              {/* Content */}
              <div className="relative z-10">
                {/* Icon Container */}
                <div className={`${card.bgAccent} w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={32} className={card.iconColor} />
                </div>

                {/* Title */}
                <h3 className="text-gray-600 text-sm font-semibold uppercase tracking-wide mb-2">
                  {card.title}
                </h3>

                {/* Count */}
                <div className="flex items-end justify-between">
                  <p className="text-4xl font-bold text-gray-900">
                    {card.count}
                  </p>
                  <ArrowUpRight 
                    size={24} 
                    className="text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" 
                  />
                </div>

                {/* Bottom Accent Line */}
                <div className={`h-1 w-0 bg-gradient-to-r ${card.gradient} rounded-full mt-4 group-hover:w-full transition-all duration-500`}></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <FileText size={24} className="text-yellow-600" />
            </div>
            <div>
              <h4 className="text-gray-900 font-semibold">Dernière actualité</h4>
              <p className="text-sm text-gray-500">Publié aujourd'hui</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Mail size={24} className="text-blue-600" />
            </div>
            <div>
              <h4 className="text-gray-900 font-semibold">Messages non lus</h4>
              <p className="text-sm text-gray-500">{messagesCount} nouveau(x)</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow duration-300">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Image size={24} className="text-emerald-600" />
            </div>
            <div>
              <h4 className="text-gray-900 font-semibold">Images totales</h4>
              <p className="text-sm text-gray-500">{imagesCount} dans la galerie</p>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Summary */}
      <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Résumé de l'activité</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-yellow-50 rounded-xl">
            <div className="text-3xl font-bold text-yellow-600 mb-1">{newsCount}</div>
            <div className="text-sm text-gray-600 font-medium">Total actualités</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-xl">
            <div className="text-3xl font-bold text-blue-600 mb-1">{messagesCount}</div>
            <div className="text-sm text-gray-600 font-medium">Messages reçus</div>
          </div>
          <div className="text-center p-4 bg-emerald-50 rounded-xl">
            <div className="text-3xl font-bold text-emerald-600 mb-1">{imagesCount}</div>
            <div className="text-sm text-gray-600 font-medium">Images publiées</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-xl">
            <div className="text-3xl font-bold text-purple-600 mb-1">{usersCount}</div>
            <div className="text-sm text-gray-600 font-medium">Utilisateurs actifs</div>
          </div>
        </div>
      </div>
    </div>
  );
}