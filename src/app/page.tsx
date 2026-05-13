'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import HeroSection from '@/components/sections/HeroSection';
import ProjectShowcase from '@/components/sections/ProjectShowcase';
import ServicesSection from '@/components/sections/ServicesSection';
import LegalInfoSection from '@/components/sections/LegalInfoSection';

export default function Home() {
    return (
        <div className="overflow-hidden">
            <HeroSection />
            <ProjectShowcase />
            <ServicesSection />
            <section className="section-spacing">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                Технологии, которые мы используем
                            </h2>
                            <p className="text-gray-600 max-w-2xl mx-auto">
                                Современный стек для создания инновационных решений
                            </p>
                        </div>
                        <div className="text-center mt-8">
                            <Link
                                href="/technologies"
                                className="inline-flex items-center px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
                            >
                                Подробнее о технологиях
                                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                </svg>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            <LegalInfoSection />
        </div>
    );
}
