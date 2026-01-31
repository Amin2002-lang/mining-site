"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, User, ArrowRight, UserPlus, CheckCircle } from "lucide-react";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    secretCode: "" // Nouveau champ
  });
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        // Affiche le message du serveur (qui peut contenir un warning sur l'email)
        alert(data.message || "Inscription réussie !");
        router.push("/login");
      } else {
        console.error("Erreur inscription :", data);
        alert(data.error || "Une erreur est survenue.");
      }
    } catch (error) {
      console.error("Erreur réseau :", error);
      alert("Une erreur est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Left Section - Registration Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <img src="/img/log.png" alt="Company Logo" className="max-w-xs max-h-24 object-contain mx-auto mb-4" />
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl mb-4">
                <UserPlus size={32} className="text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Inscription</h2>
              <p className="text-gray-500">Créez votre compte administrateur</p>
            </div>

            <div className="space-y-5">
              {/* First Name & Last Name */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Prénom</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User size={20} className="text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Prénom"
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nom</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <User size={20} className="text-gray-400" />
                    </div>
                    <input
                      type="text"
                      placeholder="Nom"
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Email Input */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail size={20} className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    placeholder="email@exemple.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Mot de passe</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock size={20} className="text-gray-400" />
                  </div>
                  <input
                    type="password"
                    placeholder="Minimum 8 caractères"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Security Code Input */}
              <div className="relative">
                <label className="block text-sm font-bold text-amber-600 mb-2 uppercase">Code Entreprise</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <CheckCircle size={20} className="text-amber-500" />
                  </div>
                  <input
                    type="text"
                    placeholder="Code fourni par l'administrateur"
                    value={formData.secretCode}
                    onChange={(e) => setFormData({ ...formData, secretCode: e.target.value })}
                    className="w-full pl-12 pr-4 py-3.5 border-2 border-amber-100 rounded-xl bg-amber-50/30 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all font-mono"
                  />
                </div>
                <p className="mt-1 text-xs text-gray-400">Requis pour valider votre appartenance à l'entreprise.</p>
              </div>

              {/* Register Button */}
              <button
                onClick={handleRegister}
                disabled={loading}
                className={`w-full mt-6 px-6 py-4 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-2 transition-all duration-300 ${loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                  }`}
              >
                {loading ? "Création..." : <>S'inscrire <ArrowRight size={20} /></>}
              </button>

              <div className="mt-8 text-center">
                <p className="text-gray-600">
                  Déjà un compte ?{" "}
                  <Link href="/login" className="text-yellow-600 hover:text-yellow-700 font-semibold hover:underline">
                    Se connecter
                  </Link>
                </p>
              </div>
            </div>

            <div className="mt-8 text-center text-sm text-gray-500">
              <p>© 2025 Tous droits réservés</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full -ml-48 -mt-48"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-white/10 rounded-full -mr-36 -mb-36"></div>

        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white w-full">
          <div className="mb-8 bg-white/20 backdrop-blur-sm p-6 rounded-3xl">
            <img src="/img/log.png" alt="Company Logo" className="max-w-xs max-h-48 object-contain" />
          </div>

          <h1 className="text-5xl font-bold mb-6 text-center">Rejoignez-nous <br /><span className="text-white/90">dès aujourd'hui</span></h1>
          <p className="text-xl text-center text-white/90 max-w-md leading-relaxed mb-12">
            Créez un compte administrateur pour gérer le contenu de votre site.
          </p>

          <div className="space-y-4 w-full max-w-md">
            {["Tableau de bord intuitif", "Gestion complète des contenus", "Sécurité maximale", "Support technique dédié"].map((feature, index) => (
              <div key={index} className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <CheckCircle size={20} />
                </div>
                <span className="font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}