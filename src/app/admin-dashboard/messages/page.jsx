'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Search,
    Trash2,
    Reply,
    Mail,
    Loader2
} from 'lucide-react';
import { fetchWithAuth } from '../../../utils/apiAuth';

export default function MessagesPage() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedMsg, setSelectedMsg] = useState(null);

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const res = await fetchWithAuth('/api/messages');
            const data = await res.json();
            setMessages(data);
        } catch (error) {
            console.error("Failed to fetch messages", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Supprimer ce message ?")) return;
        try {
            const res = await fetchWithAuth('/api/messages', {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ id })
            });

            if (res.ok) {
                setMessages(messages.filter(m => m.id !== id));
                if (selectedMsg?.id === id) setSelectedMsg(null);
            }
        } catch (error) {
            console.error("Failed to delete", error);
        }
    };

    if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-amber-500" /></div>;

    return (
        <div className="h-[calc(100vh-8rem)] flex gap-6 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            {/* Messages List - Responsive */}
            <div className={`${selectedMsg ? 'hidden lg:flex' : 'flex'} w-full lg:w-1/3 flex-col border-r border-slate-100`}>
                <div className="p-4 border-b border-slate-100 flex justify-between items-center">
                    <h2 className="font-bold text-slate-800">Boîte de réception ({messages.length})</h2>
                    <button onClick={fetchMessages} className="text-sm text-amber-500 font-medium hover:text-amber-600">
                        Actualiser
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {messages.length === 0 ? (
                        <div className="p-10 text-center text-slate-400">Aucun message</div>
                    ) : (
                        messages.map((msg) => (
                            <div
                                key={msg.id}
                                onClick={() => setSelectedMsg(msg)}
                                className={`p-4 border-b border-slate-50 cursor-pointer hover:bg-slate-50 transition-colors ${selectedMsg?.id === msg.id ? 'bg-amber-50 border-amber-200' : ''
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-1">
                                    <h4 className="font-bold text-slate-900 text-sm truncate pr-2">
                                        {msg.firstName} {msg.lastName}
                                    </h4>
                                    <span className="text-xs text-slate-400 whitespace-nowrap">
                                        {new Date(msg.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <h5 className="text-xs font-medium text-slate-600 mb-1 truncate">
                                    {msg.email}
                                </h5>
                                <p className="text-xs text-slate-500 line-clamp-2">
                                    {msg.message}
                                </p>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Message Content */}
            <div className={`${selectedMsg ? 'flex' : 'hidden lg:flex'} flex-1 flex-col bg-slate-50/30`}>
                {selectedMsg ? (
                    <>
                        {/* Toolbar */}
                        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-white">
                            <button
                                onClick={() => setSelectedMsg(null)}
                                className="lg:hidden p-2 hover:bg-slate-100 rounded-full"
                            >
                                ← Retour
                            </button>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => handleDelete(selectedMsg.id)}
                                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Body */}
                        <div className="flex-1 p-8 overflow-y-auto bg-white m-4 rounded-xl shadow-sm">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                                    {selectedMsg.firstName?.charAt(0) || '?'}
                                </div>
                                <div>
                                    <h2 className="text-xl font-bold text-slate-900">
                                        {selectedMsg.subject || "Message de contact"}
                                    </h2>
                                    <div className="flex flex-col text-sm text-slate-500">
                                        <span className="font-medium text-slate-900">
                                            {selectedMsg.firstName} {selectedMsg.lastName}
                                        </span>
                                        <a href={`mailto:${selectedMsg.email}`} className="text-amber-500 hover:underline">
                                            &lt;{selectedMsg.email}&gt;
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="prose max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap font-sans text-base p-6 bg-slate-50 rounded-lg border border-slate-100">
                                {selectedMsg.message}
                            </div>

                            <div className="mt-8 pt-8 border-t border-slate-100">
                                <a
                                    href={`mailto:${selectedMsg.email}?subject=RE: Contact UMG&body=Bonjour ${selectedMsg.firstName},`}
                                    className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-lg flex items-center gap-2 transition-colors w-fit"
                                >
                                    <Reply size={18} />
                                    Répondre par Email
                                </a>
                            </div>
                        </div>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-slate-400">
                        <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <Mail size={40} />
                        </div>
                        <p className="text-lg">Sélectionnez un message pour le lire</p>
                    </div>
                )}
            </div>
        </div>
    );
}
