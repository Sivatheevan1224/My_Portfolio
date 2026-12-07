"use client";
import { EDUCATION } from '@/constants';
import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaUniversity } from 'react-icons/fa';
import SectionFloatingIcons from './SectionFloatingIcons';

const EducationSection = () => {
    return (
        <section className='relative text-gray-900 dark:text-white w-full px-4 sm:px-6 lg:px-8 py-12 sm:py-16' id='education'>
            {/* Background effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute inset-0 bg-transparent dark:bg-black/90" />
                <SectionFloatingIcons />
            </div>

            <div className="relative max-w-5xl mx-auto">
                {/* Section Header */}
                <motion.div 
                    className='text-center mb-8 sm:mb-12'
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className='text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-3 text-gray-900 dark:text-white tracking-tight'>
                        Education <span className="text-blue-600 dark:text-cyan-400">Journey</span>
                    </h2>
                    <motion.div 
                        className="w-16 sm:w-20 h-1.5 bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-400 mx-auto rounded-full mb-3 section-underline shadow-md shadow-blue-500/30"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                    />
                    <p className='text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto px-4 font-medium'>
                        My academic journey and educational achievements that shaped my professional path
                    </p>
                </motion.div>

                <div className='max-w-4xl mx-auto relative'>
                    {/* Timeline line */}
                    <div className='absolute left-4 sm:left-5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-blue-600 via-sky-500 to-cyan-400 z-0' />

                    {Array.isArray(EDUCATION) && EDUCATION.map((edu, index) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            key={index}
                            className='relative flex flex-col mb-5 sm:mb-6 last:mb-0 group'
                        >
                            {/* Timeline dot */}
                            <div className='absolute left-4 sm:left-5 top-6 -translate-x-1/2 w-7 h-7 sm:w-9 sm:h-9 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-full border-2 sm:border-[3px] border-white dark:border-black shadow-lg shadow-blue-500/25 z-10 flex items-center justify-center'>
                                <FaGraduationCap className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                            </div>

                            {/* Content Card */}
                            <div className='pl-10 sm:pl-14 w-full'>
                                <motion.div
                                    whileHover={{ y: -4 }}
                                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                                    className='backdrop-blur-2xl bg-white/95 dark:bg-gray-900/80 p-5 sm:p-6 md:p-7 rounded-2xl shadow-lg border border-gray-200/90 dark:border-white/10 hover:border-blue-500/70 dark:hover:border-cyan-400/70 hover:shadow-xl hover:shadow-blue-500/15 dark:hover:shadow-[0_18px_40px_rgba(6,182,212,0.12)] hover:bg-white dark:hover:bg-gray-800/90 transition-all duration-300 relative overflow-hidden'
                                >
                                    <div className='relative z-10 space-y-3 sm:space-y-4'>
                                        <div className='flex flex-col sm:flex-row sm:items-start justify-between gap-3'>
                                            <div className='flex items-start gap-3 sm:gap-4 min-w-0'>
                                                <div className='w-11 h-11 sm:w-12 sm:h-12 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50 dark:bg-white/10 border border-gray-200/80 dark:border-white/10 flex items-center justify-center p-1 shadow-sm group-hover:scale-105 transition-transform duration-300'>
                                                    {edu.img}
                                                </div>
                                                <div className='min-w-0 flex-1'>
                                                    <h3 className='text-base sm:text-lg md:text-xl font-bold text-gray-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors'>
                                                        {edu.degree}
                                                    </h3>
                                                    <div className='flex items-center gap-1.5 mt-1 text-blue-600 dark:text-cyan-400'>
                                                        <FaUniversity className="w-3.5 h-3.5 flex-shrink-0" />
                                                        <p className='text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300'>
                                                            {edu.institution}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 dark:bg-cyan-500/10 text-blue-600 dark:text-cyan-400 border border-blue-500/20 dark:border-cyan-500/20 text-xs font-semibold self-start flex-shrink-0'>
                                                <FaCalendarAlt className="w-3 h-3 flex-shrink-0" />
                                                <span>{edu.duration}</span>
                                            </div>
                                        </div>

                                        <p className='text-xs sm:text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed pt-2 border-t border-gray-100 dark:border-white/10'>
                                            {edu.description}
                                        </p>
                                    </div>
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default EducationSection;
