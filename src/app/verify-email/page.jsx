'use client';

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';

function VerifyContent() {
    const searchParams = useSearchParams();
    const token = searchParams.get('token');
    const [status, setStatus] = useState('verifying'); // verifying, success, error
    const [message, setMessage] = useState('');

    useEffect(() => {
        if (!token) {
            setStatus('error');
            setMessage("Lien de vérification invalide (token manquant).");
            return;
        }

        const verify = async () => {
            try {
                const res = await fetch('/api/auth/verify', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ token }),
                });

                const data = await res.json();

                if (res.ok) {
                    setStatus('success');
                } else {
                    setStatus('error');
                    setMessage(data.error || "Échec de la vérification.");
                }
            } catch (e) {
                setStatus('error');
                setMessage("Erreur de connexion serveur.");
            }
        };

        verify();
    }, [token]);

    return (
        <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center">
            {status === 'verifying' && (
                <div className="flex flex-col items-center gap-4">
                    <Loader2 size={48} className="animate-spin text-amber-500" />
                    <h2 className="text-2xl font-bold text-gray-800">Vérification en cours...</h2>
                    <p className="text-gray-500">Veuillez patienter un instant.</p>
                </div>
            )}

            {status === 'success' && (
                <div className="flex flex-col items-center gap-4">
                    <CheckCircle size={64} className="text-green-500" />
                    <h2 className="text-2xl font-bold text-gray-800">Compte vérifié !</h2>
                    <p className="text-gray-500">Votre adresse email a été confirmée avec succès. Vous pouvez maintenant accéder à votre espace.</p>
                    <Link
                        href="/login"
                        className="mt-6 px-8 py-3 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-xl transition-all shadow-lg"
                    >
                        Se connecter
                    </Link>
                </div>
            )}

            {status === 'error' && (
                <div className="flex flex-col items-center gap-4">
                    <XCircle size={64} className="text-red-500" />
                    <h2 className="text-2xl font-bold text-gray-800">Échec de la vérification</h2>
                    <p className="text-red-500 font-medium">{message}</p>
                    <p className="text-gray-400 text-sm mt-2">Le lien a peut-être expiré ou a déjà été utilisé.</p>
                    <Link
                        href="/login"
                        className="mt-6 text-amber-600 hover:underline font-bold"
                    >
                        Retour à l'accueil
                    </Link>
                </div>
            )}
        </div>
    );
}

export default function VerifyEmailPage() {
    return (
        <div className="flex min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 items-center justify-center p-4">
            <Suspense fallback={<div>Loading...</div>}>
                <VerifyContent />
            </Suspense>
        </div>
    );
}
