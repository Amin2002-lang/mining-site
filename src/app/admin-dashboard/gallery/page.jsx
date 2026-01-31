'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    UploadCloud,
    Trash2,
    Loader2,
    Image as ImageIcon,
    Check,
    X,
    Edit2,
    Save,
    Tag
} from 'lucide-react';
import { fetchWithAuth } from '../../../utils/apiAuth';

const CATEGORIES = [
    'General',
    'Drilling',
    'Equipment',
    'Projects',
    'Rental',
    'Partners',
    'Hero',
    'Autre'
];

export default function GalleryPage() {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);

    // Nouvel état pour la catégorie lors de l'upload
    const [uploadCategory, setUploadCategory] = useState("General");

    // État pour l'édition
    const [editingImage, setEditingImage] = useState(null);

    useEffect(() => {
        fetchImages();
    }, []);

    const fetchImages = async () => {
        try {
            const res = await fetchWithAuth('/api/images');
            const data = await res.json();
            setImages(data);
        } catch (error) {
            console.error("Failed to fetch images", error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        }
    };

    const handleCancelUpload = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
        setUploadCategory("General");
    };

    const handleUpload = async () => {
        if (!selectedFile) return;

        setUploading(true);

        try {
            // Etape 1: Upload physique
            const formData = new FormData();
            formData.append('file', selectedFile);

            const uploadRes = await fetch('/api/images/upload', {
                method: 'POST',
                body: formData
            });

            if (!uploadRes.ok) throw new Error('Erreur upload fichier');

            const uploadData = await uploadRes.json();

            // Etape 2: Création en BDD avec la catégorie choisie
            const dbRes = await fetchWithAuth('/api/images', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    url: uploadData.url,
                    name: uploadData.name,
                    category: uploadCategory, // Utilisation de la catégorie sélectionnée
                    description: 'Uploaded via Dashboard'
                })
            });

            if (dbRes.ok) {
                await fetchImages();
                handleCancelUpload();
            } else {
                alert("Erreur lors de l'enregistrement en base");
            }

        } catch (error) {
            console.error("Upload failed", error);
            alert("Erreur technique: " + error.message);
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm("Voulez-vous vraiment supprimer cette image ?")) return;

        try {
            const res = await fetchWithAuth(`/api/images?id=${id}`, { method: 'DELETE' });
            if (res.ok) {
                setImages(images.filter(img => img.id !== id));
            } else {
                // Fallback
                const res2 = await fetchWithAuth('/api/images', {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ id })
                });
                if (res2.ok) setImages(images.filter(img => img.id !== id));
            }
        } catch (error) {
            console.error("Delete failed", error);
        }
    };

    const handleUpdateImage = async (e) => {
        e.preventDefault();
        try {
            const res = await fetchWithAuth('/api/images', {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id: editingImage.id,
                    category: editingImage.category,
                    description: editingImage.description,
                    name: editingImage.name
                })
            });

            if (res.ok) {
                setEditingImage(null);
                fetchImages();
            }
        } catch (error) {
            console.error("Update failed", error);
        }
    };

    if (loading) return <div className="flex justify-center p-20"><Loader2 className="animate-spin text-amber-500" /></div>;

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black text-slate-900">Médiathèque</h1>
                    <p className="text-slate-500">{images.length} images dans la galerie</p>
                </div>
            </div>

            {/* Zone Upload / Preview */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                {!selectedFile ? (
                    <div className="relative border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 p-10 text-center hover:border-amber-500 hover:bg-amber-50/50 transition-all group cursor-pointer">
                        <input
                            type="file"
                            onChange={handleFileSelect}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            accept="image/*"
                        />
                        <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                            <UploadCloud size={32} className="text-slate-400 group-hover:text-amber-500" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-700">Glissez une image ici</h3>
                        <p className="text-slate-400 text-sm">ou cliquez pour sélectionner un fichier</p>
                    </div>
                ) : (
                    <div className="flex flex-col md:flex-row items-center gap-8 animate-in fade-in zoom-in duration-300">
                        <div className="w-48 h-48 bg-slate-100 rounded-xl overflow-hidden border-2 border-slate-200 shadow-md">
                            <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                        </div>

                        <div className="flex-1 w-full max-w-md">
                            <h3 className="text-xl font-bold text-slate-900 mb-4">Détails de l'image</h3>

                            <div className="space-y-4 mb-6">
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Nom du fichier</label>
                                    <p className="text-slate-500 text-sm">{selectedFile.name}</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-1">Catégorie</label>
                                    <select
                                        value={uploadCategory}
                                        onChange={(e) => setUploadCategory(e.target.value)}
                                        className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:border-amber-500"
                                    >
                                        {CATEGORIES.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-3">
                                <button
                                    onClick={handleUpload}
                                    disabled={uploading}
                                    className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg"
                                >
                                    {uploading ? <Loader2 size={20} className="animate-spin" /> : <Check size={20} />}
                                    {uploading ? "Envoi..." : "Enregistrer"}
                                </button>

                                <button
                                    onClick={handleCancelUpload}
                                    disabled={uploading}
                                    className="px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold rounded-xl flex items-center justify-center gap-2"
                                >
                                    <X size={20} /> Annuler
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Grille Images */}
            <h2 className="font-bold text-lg text-slate-800 mt-8">Images existantes</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                <AnimatePresence>
                    {images.map((img, idx) => (
                        <motion.div
                            key={img.id || idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.5 }}
                            transition={{ delay: idx * 0.05 }}
                            onClick={() => setEditingImage(img)} // Ouvrir edit au clic
                            className="group relative aspect-square bg-slate-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md border border-slate-100 cursor-pointer"
                        >
                            <img
                                src={img.url || img.src || img}
                                alt={img.name || "Gallery"}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />

                            {/* Badge Catégorie */}
                            {img.category && (
                                <div className="absolute top-2 left-2 px-2 py-1 bg-black/50 backdrop-blur-sm rounded text-[10px] text-white font-bold uppercase tracking-wide">
                                    {img.category}
                                </div>
                            )}

                            {/* Overlay Actions */}
                            <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                <button
                                    onClick={(e) => { e.stopPropagation(); setEditingImage(img); }}
                                    className="p-2 bg-white rounded-full text-slate-900 hover:bg-amber-500 transition-colors shadow-lg"
                                >
                                    <Edit2 size={16} />
                                </button>
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleDelete(img.id); }}
                                    className="p-2 bg-white rounded-full text-red-500 hover:bg-red-500 hover:text-white transition-colors shadow-lg"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            {/* Modal Edition */}
            {editingImage && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4" onClick={() => setEditingImage(null)}>
                    <div className="bg-white rounded-2xl w-full max-w-lg p-6 shadow-2xl relative" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setEditingImage(null)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"><X size={24} /></button>
                        <h2 className="text-xl font-bold text-slate-900 mb-6">Modifier l'image</h2>

                        <div className="flex gap-4 mb-6">
                            <div className="w-1/3 aspect-square rounded-lg overflow-hidden bg-slate-100">
                                <img src={editingImage.url} className="w-full h-full object-cover" alt="Preview" />
                            </div>
                            <div className="w-2/3 space-y-4">
                                <form onSubmit={handleUpdateImage} className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nom</label>
                                        <input
                                            type="text"
                                            value={editingImage.name || ''}
                                            onChange={e => setEditingImage({ ...editingImage, name: e.target.value })}
                                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Catégorie</label>
                                        <select
                                            value={editingImage.category || 'General'}
                                            onChange={e => setEditingImage({ ...editingImage, category: e.target.value })}
                                            className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-white"
                                        >
                                            {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                        </select>
                                    </div>
                                    <button type="submit" className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold rounded-lg text-sm">
                                        Enregistrer les modifications
                                    </button>
                                </form>
                            </div>
                        </div>

                        <div className="pt-4 border-t border-slate-100 flex justify-between">
                            <span className="text-xs text-slate-400">ID: {editingImage.id}</span>
                            <button onClick={() => { handleDelete(editingImage.id); setEditingImage(null); }} className="text-red-500 text-sm hover:underline">Supprimer définitivement</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
