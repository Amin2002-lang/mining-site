'use client'

import Link from 'next/link'
import { ArrowLeft, ArrowRight, Grid } from 'lucide-react'

export default function ServicesNav({ prev, next, parent }) {
    return (
        <div className="border-t border-slate-100 bg-slate-50 py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-3 items-center gap-6">

                    {/* Previous Link */}
                    <div className="col-span-1 flex justify-start">
                        {prev ? (
                            <Link
                                href={prev.link}
                                className="group flex flex-col items-start text-left"
                            >
                                <div className="flex items-center gap-2 text-slate-400 text-sm font-medium mb-1 group-hover:text-amber-500 transition-colors">
                                    <ArrowLeft size={16} />
                                    <span>Previous</span>
                                </div>
                                <span className="text-slate-900 font-bold text-lg group-hover:text-amber-600 transition-colors">
                                    {prev.label}
                                </span>
                            </Link>
                        ) : (
                            <div />
                        )}
                    </div>

                    {/* Parent/All Link (Hidden on mobile, centered on desktop) */}
                    <div className="hidden md:flex justify-center col-span-1">
                        {parent && (
                            <Link
                                href={parent.link}
                                className="flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:border-amber-500 hover:text-amber-600 transition-all shadow-sm hover:shadow-md"
                            >
                                <Grid size={18} />
                                <span className="font-semibold">{parent.label}</span>
                            </Link>
                        )}
                    </div>

                    {/* Next Link */}
                    <div className="col-span-1 flex justify-end">
                        {next ? (
                            <Link
                                href={next.link}
                                className="group flex flex-col items-end text-right"
                            >
                                <div className="flex items-center gap-2 text-slate-400 text-sm font-medium mb-1 group-hover:text-amber-500 transition-colors">
                                    <span>Next</span>
                                    <ArrowRight size={16} />
                                </div>
                                <span className="text-slate-900 font-bold text-lg group-hover:text-amber-600 transition-colors">
                                    {next.label}
                                </span>
                            </Link>
                        ) : (
                            <div />
                        )}
                    </div>
                </div>

                {/* Mobile Parent Link */}
                <div className="md:hidden mt-8 flex justify-center">
                    {parent && (
                        <Link
                            href={parent.link}
                            className="flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-slate-200 text-slate-600 hover:border-amber-500 hover:text-amber-600 transition-all shadow-sm"
                        >
                            <Grid size={18} />
                            <span className="font-semibold">{parent.label}</span>
                        </Link>
                    )}
                </div>
            </div>
        </div>
    )
}
