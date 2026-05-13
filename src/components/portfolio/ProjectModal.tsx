'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Project } from '@/data/projects';
import { X, Calendar, Clock, User, Award, CheckCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface ProjectModalProps {
    project: Project | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
    const [photoIndex, setPhotoIndex] = useState(0);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };
        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [onClose]);

    useEffect(() => {
        setPhotoIndex(0);
    }, [project?.id, isOpen]);

    if (!project) return null;

    const photos = project.images;

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
                        role="presentation"
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                            className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="project-modal-title"
                        >
                            <div className="sticky top-0 z-10 bg-white border-b border-gray-200 p-6">
                                <div className="flex items-start justify-between gap-4">
                                    <div>
                                        <h2 id="project-modal-title" className="text-2xl font-bold text-gray-900">{project.title}</h2>
                                        <p className="text-gray-600 mt-1">{project.subtitle}</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors shrink-0"
                                        aria-label="Закрыть"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-4 mt-4 text-sm">
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Calendar className="w-4 h-4" />
                                        <span>{project.year}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <Clock className="w-4 h-4" />
                                        <span>{project.duration}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-gray-600">
                                        <User className="w-4 h-4" />
                                        <span>{project.client}</span>
                                    </div>
                                    {project.budget && (
                                        <div className="flex items-center gap-2 text-gray-600">
                                            <Award className="w-4 h-4" />
                                            <span>{project.budget}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="p-6">
                                {/* галерея project.images */}
                                {photos.length > 0 && (
                                    <div className="mb-8">
                                        <h3 className="text-lg font-semibold mb-4">Фотографии проекта</h3>
                                        <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100 border border-gray-200">
                                            <Image
                                                src={photos[photoIndex]}
                                                alt={`${project.title} — фото ${photoIndex + 1}`}
                                                fill
                                                className="object-contain"
                                                sizes="(max-width: 896px) 100vw, 896px"
                                                priority={photoIndex === 0}
                                            />
                                        </div>
                                        {photos.length > 1 && (
                                            <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                                                {photos.map((src, idx) => (
                                                    <button
                                                        key={src + idx}
                                                        type="button"
                                                        onClick={() => setPhotoIndex(idx)}
                                                        className={cn(
                                                            'relative shrink-0 w-20 h-14 rounded-lg overflow-hidden border-2 transition-all',
                                                            photoIndex === idx
                                                                ? 'border-accent ring-2 ring-accent/30'
                                                                : 'border-transparent hover:border-gray-300'
                                                        )}
                                                        aria-label={`Показать фото ${idx + 1}`}
                                                    >
                                                        <Image
                                                            src={src}
                                                            alt=""
                                                            fill
                                                            className="object-cover"
                                                            sizes="80px"
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="mb-8">
                                    <h3 className="text-lg font-semibold mb-4">О проекте</h3>
                                    <p className="text-gray-700 leading-relaxed">{project.fullDescription}</p>
                                </div>

                                <div className="mb-8">
                                    <h3 className="text-lg font-semibold mb-4">Достигнутые результаты</h3>
                                    <ul className="space-y-3">
                                        {project.results.map((result, idx) => (
                                            <motion.li
                                                key={idx}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: idx * 0.1 }}
                                                className="flex items-start gap-3"
                                            >
                                                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                                                <span className="text-gray-700">{result}</span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mb-8">
                                    <h3 className="text-lg font-semibold mb-4">Использованные технологии</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {project.technologies.map((tech) => (
                                            <span
                                                key={tech}
                                                className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm">{tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
