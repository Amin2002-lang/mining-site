'use client'

import { motion } from 'framer-motion'

export default function PageHero({ title, subtitle, image, height = "70vh" }) {
    return (
        <div className={`relative w-full overflow-hidden bg-slate-900`} style={{ height }}>
            {/* Background Image with Parallax Effect */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 w-full h-full">
                    <img
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover"
                    />
                </div>
                {/* Gradient Overlay - Subtle and Professional */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/50 to-transparent" />
            </div>

            {/* Content Container - Perfectly Centered */}
            <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center h-full">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="max-w-3xl"
                    >
                        {/* Subtitle */}
                        {subtitle && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: 0.3 }}
                                className="mb-4 sm:mb-6"
                            >
                                <span className="inline-block px-4 py-2 bg-amber-500 text-slate-900 font-bold text-xs sm:text-sm uppercase tracking-widest">
                                    {subtitle}
                                </span>
                            </motion.div>
                        )}

                        {/* Main Title */}
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6"
                        >
                            {title}
                        </motion.h1>

                        {/* Decorative Line */}
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "120px" }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                            className="h-1 bg-amber-500"
                        />
                    </motion.div>
                </div>
            </div>

            {/* Bottom Fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
        </div>
    )
}
