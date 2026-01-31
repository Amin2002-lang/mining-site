"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, Mail, ArrowRight, Shield } from "lucide-react"; // Changé User en Mail

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" }); // username -> email
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        // Le cookie est set automatiquement par le serveur (HttpOnly)
        // On n'a plus besoin de localStorage pour la sécurité
        // On redirige direct
        router.push("/admin-dashboard");
        router.refresh(); // Force le rechargement pour que le middleware voie le cookie
      } else {
        console.error("Login error:", data);
        alert(data.error || "Une erreur est survenue. Veuillez réessayer.");
      }
    } catch (error) {
      console.error("Network error:", error);
      alert("Une erreur réseau est survenue. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Left Section - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/10 rounded-full -ml-36 -mb-36"></div>

        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white w-full">
          <div className="mb-8 bg-white/20 backdrop-blur-sm p-6 rounded-3xl">
            <img
              src="/img/log.png"
              alt="Company Logo"
              className="max-w-xs max-h-48 object-contain"
            />
          </div>

          <h1 className="text-5xl font-bold mb-6 text-center">
            Bienvenue sur votre
            <br />
            <span className="text-white/90">Espace Admin</span>
          </h1>

          <p className="text-xl text-center text-white/90 max-w-md leading-relaxed">
            Connectez-vous pour accéder à votre tableau de bord et gérer vos données en toute simplicité.
          </p>

          <div className="mt-12 flex items-center gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-3">
                <Shield size={32} />
              </div>
              <p className="text-sm font-medium">Sécurisé</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-3">
                <Lock size={32} />
              </div>
              <p className="text-sm font-medium">Protégé</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Section - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <img
              src="/img/log.png"
              alt="Company Logo"
              className="max-w-xs max-h-24 object-contain mx-auto mb-4"
            />
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Connexion
              </h2>
              <p className="text-gray-500">Accédez à votre espace administrateur</p>
            </div>

            <div className="space-y-5">
              {/* Email Input */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Adresse Email
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Mail size={20} className="text-gray-400" />
                  </div>
                  <input
                    type="email"
                    placeholder="Entrez votre email pro"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="relative">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mot de passe
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Lock size={20} className="text-gray-400" />
                  </div>
                  <input
                    type="password"
                    placeholder="Entrez votre mot de passe"
                    value={formData.password}
                    onChange={(e) =>
                      setFormData({ ...formData, password: e.target.value })
                    }
                    className="w-full pl-12 pr-4 py-3.5 border border-gray-300 rounded-xl bg-gray-50 text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
                  />
                </div>
              </div>

              {/* Forgot Password Link */}
              <div className="flex justify-end">
                <a href="#" className="text-sm text-yellow-600 hover:text-yellow-700 font-medium">
                  Mot de passe oublié ?
                </a>
              </div>
            </div>

            {/* Login Button */}
            <button
              onClick={handleLogin}
              disabled={loading}
              className={`w-full mt-6 px-6 py-4 rounded-xl text-white font-semibold text-lg flex items-center justify-center gap-2 transition-all duration-300 ${loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-yellow-400 to-yellow-600 hover:from-yellow-500 hover:to-yellow-700 shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                }`}
            >
              {loading ? (
                "Connexion en cours..."
              ) : (
                <>
                  Se connecter
                  <ArrowRight size={20} />
                </>
              )}
            </button>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center text-sm text-gray-500">
            <p>© 2025 Tous droits réservés</p>
          </div>
        </div>
      </div>
    </div>
  );
}