'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Plus,
    Search,
    Trash2,
    Calendar,
    Loader2,
    X,
    Save,
    Edit,
    Eye,
    ArrowRight
} from 'lucide-react';
import { fetchWithAuth } from '../../../utils/apiAuth';

export default function NewsPage() {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [viewModal, setViewModal] = useState(null); // Pour la visualisation

    // État du formulaire
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        id: null,
        title: '',
        description: '', // Note: API utilise 'content'
        category: 'Projets',
        image: ''
    });

    useEffect(() => {
        fetchNews();
    }, []);

    const fetchNews = async () => {
        try {
            const res = await fetchWithAuth('/api/news');
            const data = await res.json();
            setNews(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    // Ouvrir modale en mode Création
    const handleOpenCreate = () => {
        setIsEditing(false);
        setFormData({ id: null, title: '', description: '', category: 'Projets', image: '' });
        setShowModal(true);
    };

    // Ouvrir modale en mode Edition
    const handleOpenEdit = (item) => {
        setIsEditing(true);
        setFormData({
            id: item.id,
            title: item.title,
            description: item.content || item.description || '', // Adapter selon le champ API
            category: item.category || 'Projets',
            image: item.images?.[0]?.url || item.image || '' // Adapter selon structure images
        });
        setShowModal(true);
    };

    const handleDelete = async (id) => {
        if (!confirm('Supprimer cet article ?')) return;
        try {
            await fetchWithAuth(`/api/news?id=${id}`, {
                method: 'DELETE'
            });
            setNews(news.filter(n => n.id !== id));
        } catch (e) {
            console.error(e);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const url = '/api/news';
            const method = isEditing ? 'PATCH' : 'POST';

            // Mapper les champs pour correspondre à l'API
            const payload = {
                id: formData.id,
                title: formData.title,
                content: formData.description, // API attend 'content'
                // Pour les images, l'API attend un array 'images'
                images: formData.image ? [{ url: formData.image, category: formData.category }] : [],
                category: formData.category
            };

            const res = await fetchWithAuth(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (res.ok) {
                setShowModal(false);
                fetchNews();
            } else {
                alert("Erreur lors de l'enregistrement");
            }
        } catch (e) {
            console.error(e);
        }
    };

    if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-amber-500" /></div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-black text-slate-900">Gestion des Actualités</h1>
                    <p className="text-slate-500">Gérez les articles du blog</p>
                </div>
                <button
                    onClick={handleOpenCreate}
                    className="flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-xl transition-all shadow-lg shadow-amber-500/20 active:scale-95"
                >
                    <Plus size={20} />
                    <span>Créer un article</span>
                </button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {news.length === 0 ? (
                    <div className="col-span-3 text-center py-10 text-slate-400">Aucune actualité</div>
                ) : (
                    news.map((item, idx) => {
                        // Extraction de l'image (structure potentielle nested)
                        const displayImage = item.images?.[0]?.url || item.image;

                        return (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden group hover:shadow-xl transition-all flex flex-col"
                            >
                                <div className="relative h-48 overflow-hidden bg-slate-100">
                                    {displayImage ? (
                                        <img src={displayImage} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    ) : (
                                        <div className="flex items-center justify-center h-full text-slate-300 font-bold">Sans Image</div>
                                    )}
                                    {/* Overlay actions rapides */}
                                    <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button onClick={() => setViewModal(item)} className="p-2 bg-white/90 rounded-full hover:bg-white text-slate-700 hover:text-blue-600 shadow-sm" title="Voir">
                                            <Eye size={16} />
                                        </button>
                                        <button onClick={() => handleOpenEdit(item)} className="p-2 bg-white/90 rounded-full hover:bg-white text-slate-700 hover:text-amber-600 shadow-sm" title="Modifier">
                                            <Edit size={16} />
                                        </button>
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="text-amber-500 text-xs font-bold uppercase tracking-wider">
                                            {item.category || "News"}
                                        </span>
                                        <span className="text-slate-400 text-xs flex items-center gap-1 ml-auto">
                                            <Calendar size={12} />
                                            {new Date(item.createdAt || Date.now()).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 line-clamp-2 leading-tight">
                                        {item.title}
                                    </h3>
                                    <p className="text-sm text-slate-500 line-clamp-3 mb-4 flex-1">
                                        {item.content || item.description}
                                    </p>
                                    <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                                        <button onClick={() => setViewModal(item)} className="text-xs font-bold text-slate-400 hover:text-slate-700 uppercase tracking-wide">
                                            Lire la suite
                                        </button>
                                        <button
                                            onClick={() => handleDelete(item.id)}
                                            className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        )
                    })
                )}
            </div>

            {/* Modal Création / Edition */}
            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-2xl w-full max-w-lg p-8 shadow-2xl relative">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
                        >
                            <X size={24} />
                        </button>

                        <h2 className="text-2xl font-bold text-slate-900 mb-6">
                            {isEditing ? "Modifier l'article" : "Nouvel Article"}
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Titre</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={e => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Catégorie</label>
                                <select
                                    value={formData.category}
                                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
                                >
                                    <option>Projets</option>
                                    <option>Entreprise</option>
                                    <option>Équipement</option>
                                    <option>Autre</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">Contenu</label>
                                <textarea
                                    value={formData.description}
                                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                                    rows={6}
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-slate-700 mb-1">URL Image (Optionnel)</label>
                                <input
                                    type="text"
                                    value={formData.image}
                                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                                    placeholder="https://..."
                                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
                                />
                            </div>

                            <div className="flex justify-end gap-3 mt-8">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="px-6 py-2 text-slate-600 font-bold hover:bg-slate-100 rounded-lg"
                                >
                                    Annuler
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-lg flex items-center gap-2"
                                >
                                    <Save size={18} />
                                    {isEditing ? "Mettre à jour" : "Publier"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Visualisation */}
            {viewModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4 overflow-y-auto" onClick={() => setViewModal(null)}>
                    <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl relative my-8" onClick={e => e.stopPropagation()}>
                        <button
                            onClick={() => setViewModal(null)}
                            className="absolute top-4 right-4 z-10 bg-white/50 backdrop-blur-sm p-2 rounded-full text-slate-800 hover:bg-white"
                        >
                            <X size={24} />
                        </button>

                        <div className="relative h-64 bg-slate-100">
                            {(viewModal.images?.[0]?.url || viewModal.image) && (
                                <img
                                    src={viewModal.images?.[0]?.url || viewModal.image}
                                    className="w-full h-full object-cover"
                                    alt={viewModal.title}
                                />
                            )}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 pt-20">
                                <span className="inline-block px-3 py-1 bg-amber-500 text-slate-900 font-bold text-xs uppercase rounded mb-3">
                                    {viewModal.category || "News"}
                                </span>
                                <h1 className="text-3xl font-bold text-white leading-tight">
                                    {viewModal.title}
                                </h1>
                            </div>
                        </div>

                        <div className="p-8">
                            <div className="flex items-center gap-2 text-slate-400 text-sm mb-6 border-b border-slate-100 pb-4">
                                <Calendar size={16} />
                                Publié le {new Date(viewModal.createdAt).toLocaleDateString()}
                            </div>
                            <div className="prose max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap">
                                {viewModal.content || viewModal.description}
                            </div>
                        </div>

                        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end gap-3">
                            <button onClick={() => { setViewModal(null); handleOpenEdit(viewModal); }} className="px-4 py-2 border border-slate-200 bg-white text-slate-700 font-bold rounded-lg hover:bg-slate-50">
                                Modifier
                            </button>
                            <button onClick={() => setViewModal(null)} className="px-4 py-2 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800">
                                Fermer
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
