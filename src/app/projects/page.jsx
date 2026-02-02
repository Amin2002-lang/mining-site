"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../../components/PageHero";
import Link from "next/link";

function OurProjectPage() {
  const [popup, setPopup] = useState({ visible: false, project: null, imageIndex: 0 });
  const [projectImages, setProjectImages] = useState([]);

  // Fetch project images safely
  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch("/api/images?category=project");
        const data = await res.json();
        if (Array.isArray(data)) {
          setProjectImages(data);
        } else {
          console.error("Data is not an array:", data);
          setProjectImages([]);
        }
      } catch (error) {
        console.error("Fetch error:", error);
        setProjectImages([]);
      }
    };

    fetchImages();
  }, []);

  // Open modal safely
  const openPopup = (project) => {
    if (!project || !project.images || project.images.length === 0) return;
    setPopup({ visible: true, project, imageIndex: 0 });
  };

  const closePopup = () => {
    setPopup({ visible: false, project: null, imageIndex: 0 });
  };

  return (
    <div className="min-h-screen bg-white">
      <PageHero title="Our Projects" subtitle="Portfolio" image="/img/umg.jpg" />

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-slate-900 mb-6">Recent Achievements</h2>
            <p className="text-slate-600 text-lg max-w-3xl mx-auto">
              Showcasing our expertise in mining, drilling, and sustainable development across West Africa
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {projectImages.map((img, idx) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group cursor-pointer"
                onClick={() =>
                  openPopup({ title: img.name, images: [img.url], description: img.description })
                }
              >
                <div className="relative h-80 overflow-hidden rounded-lg shadow-lg">
                  <img
                    src={img.url}
                    alt={img.name || "Project"}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <h3 className="text-xl font-bold text-white mb-2">{img.name || "Project"}</h3>
                    <p className="text-slate-300 text-sm line-clamp-2">
                      {img.description || "View project details"}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Empty State */}
          {projectImages.length === 0 && (
            <div className="text-center py-20">
              <p className="text-slate-500 text-lg">No projects available at the moment</p>
            </div>
          )}

          {/* Location Link */}
          <div className="text-center mt-16">
            <Link
              href="/projects/location"
              className="inline-block px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg transition-colors"
            >
              View Project Locations
            </Link>
          </div>
        </div>
      </section>

      {/* Modal */}
      {popup.visible && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/95 p-4"
          onClick={closePopup}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative w-full max-w-4xl bg-white rounded-lg p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center transition-colors"
            >
              ✕
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="relative h-96 bg-slate-100 rounded-lg overflow-hidden">
                <img
                  src={popup.project.images?.[popup.imageIndex] || "/placeholder.png"}
                  alt={popup.project.title || "Project"}
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">{popup.project.title}</h2>
                <p className="text-slate-700 leading-relaxed">
                  {popup.project.description ||
                    "Detailed project information showcasing our commitment to excellence and innovation in the mining industry."}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

export default OurProjectPage;
