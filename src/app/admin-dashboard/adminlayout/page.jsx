"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Menu, X, LogOut, FileText, ImageIcon, Mail, Plus, Trash2, Eye, Edit, Home as HomeIcon, UserIcon, User2Icon, Search, Bell, ChevronDown } from "lucide-react";
import ReactPaginate from "react-paginate";
import Home from "../../../components/dashboard/Home";

export default function AdminDashboard() {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showImageModal, setShowImageModal] = useState(false);
  const [editingImage, setEditingImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [showNewsModal, setShowNewsModal] = useState(false);
  const [editingNews, setEditingNews] = useState(null);
  const [newsFormData, setNewsFormData] = useState({
    title: "",
    eventDate: "",
    content: "",
    image: null,
  });
  const [viewingNews, setViewingNews] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [viewingMessage, setViewingMessage] = useState(null);
  const [messages, setMessages] = useState([]);
  const [news, setNews] = useState([]);
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({ title: "", content: "", image: null });
  const [imageFormData, setImageFormData] = useState({
    file: null,
    category: "",
    description: "",
  });
  const [currentPage, setCurrentPage] = useState(0);

  const itemsPerPage = 10;
  const categories = ["equipment", "project", "service"];

  const fetchCounts = async () => {
    try {
      const [messagesRes, newsRes, imagesRes, usersRes] = await Promise.all([
        fetch("/api/messages"),
        fetch("/api/news"),
        fetch("/api/news/images"),
        fetch("/api/users"),
      ]);

      const [messagesData, newsData, imagesData, usersData] = await Promise.all([
        messagesRes.json(),
        newsRes.json(),
        imagesRes.json(),
        usersRes.json(),
      ]);

      setMessages(messagesData);
      setNews(newsData);
      setImages(imagesData);
      setUsers(Array.isArray(usersData) ? usersData : []);
    } catch (error) {
      console.error("Error fetching counts:", error);
    }
  };

  const fetchMessages = async () => {
    const res = await fetch("/api/messages");
    const data = await res.json();
    setMessages(data);
  };

  const fetchNews = async () => {
    const res = await fetch("/api/news");
    const data = await res.json();
    setNews(data);
  };

  const fetchImages = async () => {
    const res = await fetch("/api/news/images");
    const data = await res.json();
    setImages(data);
  };

  const fetchUsers = async () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
    if (!token) {
      console.error("Token non trouvé dans localStorage");
      return;
    }

    try {
      const res = await fetch("/api/users", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Erreur inconnue");
      }

      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error("Erreur lors du chargement des utilisateurs :", err.message);
    }
  };

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
    if (!token) {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem("token") : null;
    if (token) {
      fetchUsers();
      fetchMessages();
      fetchNews();
      fetchImages();
    }
  }, []);

  const toggleReadMessage = async (id) => {
    await fetch(`/api/messages/${id}`, { method: "PATCH" });
    fetchMessages();
  };

  const deleteMessage = async (id) => {
    await fetch(`/api/messages/${id}`, { method: "DELETE" });
    fetchMessages();
  };

  const handleMessageView = (message) => {
    setViewingMessage(message);
  };

  const closeMessageView = () => {
    setViewingMessage(null);
  };

  const handleNewsSubmit = async () => {
    if (!newsFormData.title || !newsFormData.eventDate || !newsFormData.content) {
      alert("Title, event date, and content are required.");
      return;
    }

    let uploadData = {};
    if (newsFormData.image) {
      const formDataUpload = new FormData();
      formDataUpload.append("file", newsFormData.image);

      const uploadRes = await fetch("/api/images/upload", { method: "POST", body: formDataUpload });
      if (!uploadRes.ok) {
        alert("Image upload failed.");
        return;
      }
      uploadData = await uploadRes.json();
    }

    const metadataRes = await fetch("/api/news", {
      method: editingNews ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingNews?.id,
        title: newsFormData.title,
        eventDate: newsFormData.eventDate,
        content: newsFormData.content,
        imageUrl: uploadData.url || editingNews?.imageUrl || null,
      }),
    });

    if (metadataRes.ok) {
      fetchNews();
      setShowNewsModal(false);
      setNewsFormData({ title: "", eventDate: "", content: "", image: null });
      setEditingNews(null);
    } else {
      alert("Failed to save news.");
    }
  };

  const handleNewsEdit = (news) => {
    setNewsFormData({
      title: news.title,
      eventDate: news.eventDate.split("T")[0],
      content: news.content,
      image: null,
    });
    setEditingNews(news);
    setShowNewsModal(true);
  };

  const handleNewsDelete = async (id) => {
    if (confirm("Are you sure you want to delete this news?")) {
      await fetch(`/api/news?id=${id}`, { method: "DELETE" });
      fetchNews();
    }
  };

  const handleNewsView = (news) => {
    setViewingNews(news);
  };

  const closeNewsView = () => {
    setViewingNews(null);
  };

  const handleImageSubmit = async () => {
    if (!imageFormData.file || !imageFormData.category) {
      alert("Please select an image and provide a category.");
      return;
    }

    const formDataUpload = new FormData();
    formDataUpload.append("file", imageFormData.file);

    const uploadRes = await fetch("/api/images/upload", { method: "POST", body: formDataUpload });
    if (!uploadRes.ok) {
      alert("Image upload failed.");
      return;
    }

    const uploadData = await uploadRes.json();

    const metadataRes = await fetch("/api/news/images", {
      method: editingImage ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editingImage?.id,
        url: uploadData.url,
        category: imageFormData.category,
        description: imageFormData.description,
      }),
    });

    if (metadataRes.ok) {
      fetchImages();
      setShowImageModal(false);
      setImageFormData({ file: null, category: "", description: "" });
      setEditingImage(null);
    } else {
      alert("Failed to save image metadata.");
    }
  };

  const handleImageEdit = (image) => {
    setImageFormData({
      file: null,
      category: image.category,
      description: image.description,
    });
    setEditingImage(image);
    setShowImageModal(true);
  };

  const handleImageDelete = async (id) => {
    if (confirm("Are you sure you want to delete this image?")) {
      await fetch(`/api/news/images?id=${id}`, { method: "DELETE" });
      fetchImages();
    }
  };

  const handleImagePreview = (url) => {
    window.open(url, "_blank");
  };

  const handlePageChange = ({ selected }) => {
    setCurrentPage(selected);
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Enhanced Sidebar */}
      <div
        className={`${
          sidebarOpen ? "w-72" : "w-20"
        } bg-white border-r border-gray-200 transition-all duration-300 flex flex-col shadow-xl`}
      >
        <div className="p-6 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-yellow-400 to-yellow-500">
          <img
            src="/img/log.png"
            alt="UMG Admin Logo"
            className={`h-10 transition-opacity duration-300 ${sidebarOpen ? "opacity-100" : "opacity-0 w-0"}`}
          />
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-yellow-600 rounded-lg text-white transition-colors duration-200"
          >
            {sidebarOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          {[
            { id: "home", icon: HomeIcon, label: "Dashboard" },
            { id: "messages", icon: Mail, label: "Messages" },
            { id: "news", icon: FileText, label: "Actualités" },
            { id: "images", icon: ImageIcon, label: "Galerie" },
            { id: "users", icon: User2Icon, label: "Utilisateurs" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id
                  ? "bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-lg transform scale-105"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
              }`}
            >
              <item.icon size={22} className="flex-shrink-0" />
              {sidebarOpen && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <a
            href="/"
            className="w-full flex items-center gap-3 p-3 text-blue-400 hover:bg-gray-700 rounded-lg transition"
          >
            <HomeIcon size={20} />
            <span className={sidebarOpen ? "" : undefined}>Voir le site</span>
          </a>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header Bar */}
        <div className="bg-white border-b border-gray-200 px-8 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                {activeTab === "home" && "Dashboard"}
                {activeTab === "messages" && "Messages"}
                {activeTab === "news" && "Actualités"}
                {activeTab === "images" && "Galerie"}
                {activeTab === "users" && "Utilisateurs"}
              </h1>
              <p className="text-sm text-gray-500 mt-1">Bienvenue dans votre espace d'administration</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Bell size={20} className="text-gray-600" />
              </button>
              <div className="flex items-center gap-3 px-4 py-2 bg-gray-100 rounded-lg">
                <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center text-white font-semibold">
                  A
                </div>
                <span className="text-sm font-medium text-gray-700">Admin</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-8 bg-gradient-to-br from-gray-50 to-gray-100">
          {/* Home Tab */}
          {activeTab === "home" && (
            <Home
              newsCount={news.length}
              messagesCount={messages.length}
              imagesCount={images.length}
              usersCount={users.length}
              onCardClick={(tab) => setActiveTab(tab)}
            />
          )}

          {/* Messages Tab */}
          {activeTab === "messages" && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                      <tr>
                        {["Nom", "Email", "Téléphone", "Entreprise", "Sujet", "Raison", "Message", "Actions"].map((header) => (
                          <th key={header} className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {messages
                        .slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage)
                        .map((msg) => (
                          <tr key={msg.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 text-sm font-medium text-gray-900">{msg.name}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{msg.email}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{msg.phone || "N/A"}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{msg.company || "N/A"}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{msg.subject || "N/A"}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{msg.contactReason || "N/A"}</td>
                            <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">{msg.message}</td>
                            <td className="px-6 py-4">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleMessageView(msg)}
                                  className="p-2 rounded-lg hover:bg-green-50 transition-colors group"
                                >
                                  <Eye size={18} className="text-green-600 group-hover:scale-110 transition-transform" />
                                </button>
                                <button
                                  onClick={() => deleteMessage(msg.id)}
                                  className="p-2 rounded-lg hover:bg-red-50 transition-colors group"
                                >
                                  <Trash2 size={18} className="text-red-600 group-hover:scale-110 transition-transform" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <ReactPaginate
                    previousLabel={"← Précédent"}
                    nextLabel={"Suivant →"}
                    pageCount={Math.ceil(messages.length / itemsPerPage)}
                    onPageChange={handlePageChange}
                    containerClassName={"flex justify-center items-center gap-2"}
                    pageClassName={"px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-yellow-50 hover:text-yellow-600 transition-colors cursor-pointer border border-gray-200"}
                    activeClassName={"bg-gradient-to-r from-yellow-400 to-yellow-500 text-white border-yellow-500"}
                    previousClassName={"px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-yellow-50 hover:text-yellow-600 transition-colors cursor-pointer border border-gray-200"}
                    nextClassName={"px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-yellow-50 hover:text-yellow-600 transition-colors cursor-pointer border border-gray-200"}
                  />
                </div>
              </div>
            </div>
          )}

          {/* News Tab */}
          {activeTab === "news" && (
            <div className="space-y-6">
              <button
                onClick={() => {
                  setShowNewsModal(true);
                  setEditingNews(null);
                  setNewsFormData({ title: "", eventDate: "", content: "", image: null });
                }}
                className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white rounded-xl flex items-center gap-2 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Plus size={20} /> Nouvelle actualité
              </button>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                      <tr>
                        {["Titre", "Date", "Description", "Actions"].map((header) => (
                          <th key={header} className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {news
                        .slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage)
                        .map((n) => (
                          <tr key={n.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-6 py-4 text-sm font-medium text-gray-900">{n.title}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">
                              {new Date(n.eventDate).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600 max-w-md truncate">{n.content}</td>
                            <td className="px-6 py-4">
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleNewsView(n)}
                                  className="p-2 rounded-lg hover:bg-green-50 transition-colors group"
                                >
                                  <Eye size={18} className="text-green-600 group-hover:scale-110 transition-transform" />
                                </button>
                                <button
                                  onClick={() => handleNewsEdit(n)}
                                  className="p-2 rounded-lg hover:bg-blue-50 transition-colors group"
                                >
                                  <Edit size={18} className="text-blue-600 group-hover:scale-110 transition-transform" />
                                </button>
                                <button
                                  onClick={() => handleNewsDelete(n.id)}
                                  className="p-2 rounded-lg hover:bg-red-50 transition-colors group"
                                >
                                  <Trash2 size={18} className="text-red-600 group-hover:scale-110 transition-transform" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                  <ReactPaginate
                    previousLabel={"← Précédent"}
                    nextLabel={"Suivant →"}
                    pageCount={Math.ceil(news.length / itemsPerPage)}
                    onPageChange={handlePageChange}
                    containerClassName={"flex justify-center items-center gap-2"}
                    pageClassName={"px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-yellow-50 hover:text-yellow-600 transition-colors cursor-pointer border border-gray-200"}
                    activeClassName={"bg-gradient-to-r from-yellow-400 to-yellow-500 text-white border-yellow-500"}
                    previousClassName={"px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-yellow-50 hover:text-yellow-600 transition-colors cursor-pointer border border-gray-200"}
                    nextClassName={"px-4 py-2 bg-white text-gray-700 rounded-lg hover:bg-yellow-50 hover:text-yellow-600 transition-colors cursor-pointer border border-gray-200"}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Images Tab */}
          {activeTab === "images" && (
            <div className="space-y-6">
              <button
                onClick={() => {
                  setShowImageModal(true);
                  setEditingImage(null);
                  setImageFormData({ file: null, category: "", description: "" });
                }}
                className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white rounded-xl flex items-center gap-2 transition-all duration-200 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Plus size={20} /> Nouvelle image
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {images.map((img) => (
                  <div
                    key={img.id}
                    className="group relative rounded-2xl bg-white border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="aspect-video w-full overflow-hidden bg-gray-100">
                      <img
                        src={img.url}
                        alt={img.name || "Image"}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-sm font-semibold text-gray-900 mb-1 truncate">
                        {img.name || "Image"}
                      </p>
                      <p className="text-xs text-yellow-600 font-medium mb-2">{img.category}</p>
                      <p className="text-xs text-gray-500 mb-3 line-clamp-2">{img.description}</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleImagePreview(img.url)}
                          className="flex-1 px-3 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1"
                        >
                          <Eye size={14} /> Voir
                        </button>
                        <button
                          onClick={() => handleImageEdit(img)}
                          className="flex-1 px-3 py-2 bg-green-50 hover:bg-green-100 text-green-600 rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-1"
                        >
                          <Edit size={14} /> Modifier
                        </button>
                        <button
                          onClick={() => handleImageDelete(img.id)}
                          className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs font-medium transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Users Tab */}
          {activeTab === "users" && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                      <tr>
                        {["Nom d'utilisateur", "Rôle", "Actions"].map((header) => (
                          <th key={header} className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {users.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">{user.username}</td>
                          <td className="px-6 py-4">
                            <span className="px-3 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
                              {user.role}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <button className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-sm font-medium transition-colors">
                              Supprimer
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals remain the same but with enhanced styling */}
      {showNewsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                setShowNewsModal(false);
                setEditingNews(null);
              }}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} className="text-gray-500" />
            </button>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {editingNews ? "Modifier l'actualité" : "Nouvelle actualité"}
            </h2>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Titre</label>
                <input
                  type="text"
                  placeholder="Entrez le titre"
                  value={newsFormData.title}
                  onChange={(e) => setNewsFormData({ ...newsFormData, title: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Date de l'événement</label>
                <input
                  type="date"
                  value={newsFormData.eventDate}
                  onChange={(e) => setNewsFormData({ ...newsFormData, eventDate: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <textarea
                  placeholder="Entrez la description"
                  rows="5"
                  value={newsFormData.content}
                  onChange={(e) => setNewsFormData({ ...newsFormData, content: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all text-gray-900 resize-none"
                ></textarea>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-8">
              <button
                onClick={() => {
                  setShowNewsModal(false);
                  setEditingNews(null);
                }}
                className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleNewsSubmit}
                className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white rounded-xl font-medium transition-all shadow-lg"
              >
                {editingNews ? "Modifier" : "Ajouter"}
              </button>
            </div>
          </div>
        </div>
      )}

      {showImageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => {
                setShowImageModal(false);
                setEditingImage(null);
              }}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} className="text-gray-500" />
            </button>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              {editingImage ? "Modifier l'image" : "Nouvelle image"}
            </h2>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Fichier</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFormData({ ...imageFormData, file: e.target.files[0] })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all text-gray-900 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-yellow-50 file:text-yellow-700 hover:file:bg-yellow-100"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Catégorie</label>
                <select
                  value={imageFormData.category}
                  onChange={(e) => setImageFormData({ ...imageFormData, category: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all text-gray-900"
                >
                  <option value="">Sélectionnez une catégorie</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
                <textarea
                  placeholder="Entrez une description"
                  rows="4"
                  value={imageFormData.description}
                  onChange={(e) => setImageFormData({ ...imageFormData, description: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all text-gray-900 resize-none"
                ></textarea>
              </div>
            </div>
            <div className="flex justify-end gap-3 mt-8">
              <button
                onClick={() => {
                  setShowImageModal(false);
                  setEditingImage(null);
                }}
                className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors"
              >
                Annuler
              </button>
              <button
                onClick={handleImageSubmit}
                className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white rounded-xl font-medium transition-all shadow-lg"
              >
                {editingImage ? "Modifier" : "Ajouter"}
              </button>
            </div>
          </div>
        </div>
      )}

      {imagePreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl p-6">
            <button
              onClick={() => setImagePreview(null)}
              className="absolute top-6 right-6 p-2 bg-white hover:bg-gray-100 rounded-full transition-colors shadow-lg"
            >
              <X size={24} className="text-gray-700" />
            </button>
            <div className="flex items-center justify-center">
              <img src={imagePreview} alt="Preview" className="object-contain max-w-full max-h-[80vh] rounded-xl" />
            </div>
          </div>
        </div>
      )}

      {viewingNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={closeNewsView}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} className="text-gray-500" />
            </button>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">{viewingNews.title}</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="font-semibold">Date de l'événement:</span>
                <span>{new Date(viewingNews.eventDate).toLocaleDateString('fr-FR', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              {viewingNews.imageUrl && (
                <img
                  src={viewingNews.imageUrl}
                  alt="News Image"
                  className="w-full h-64 object-cover rounded-xl shadow-md"
                />
              )}
              <div className="prose prose-sm max-w-none">
                <p className="text-gray-700 leading-relaxed">{viewingNews.content}</p>
              </div>
            </div>
            <button
              onClick={closeNewsView}
              className="mt-6 w-full px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white rounded-xl font-medium transition-all shadow-lg"
            >
              Fermer
            </button>
          </div>
        </div>
      )}

      {viewingMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={closeMessageView}
              className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={24} className="text-gray-500" />
            </button>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Détails du message</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Nom</p>
                  <p className="text-sm font-medium text-gray-900">{viewingMessage.name}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Email</p>
                  <p className="text-sm font-medium text-gray-900">{viewingMessage.email}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Téléphone</p>
                  <p className="text-sm font-medium text-gray-900">{viewingMessage.phone || "N/A"}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Entreprise</p>
                  <p className="text-sm font-medium text-gray-900">{viewingMessage.company || "N/A"}</p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Sujet</p>
                <p className="text-sm font-medium text-gray-900">{viewingMessage.subject || "N/A"}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Raison du contact</p>
                <p className="text-sm font-medium text-gray-900">{viewingMessage.contactReason || "N/A"}</p>
              </div>
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <p className="text-xs font-semibold text-yellow-800 uppercase tracking-wide mb-2">Message</p>
                <p className="text-sm text-gray-900 leading-relaxed">{viewingMessage.message}</p>
              </div>
            </div>
            <button
              onClick={closeMessageView}
              className="mt-6 w-full px-6 py-3 bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-white rounded-xl font-medium transition-all shadow-lg"
            >
              Fermer
            </button>
          </div>
        </div>
      )}
    </div>
  );
}