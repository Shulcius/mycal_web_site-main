'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Project } from '@/data/projects';
import { Calendar, Clock, User, Award } from 'lucide-react';
import { useState } from 'react';

interface ProjectCardProps {
    project: Project;
    index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
    const [isHovered, setIsHovered] = useState(false);
    const cover = project.images[0];

    const statusColors = {
        completed: 'bg-green-100 text-green-800',
        'in-progress': 'bg-blue-100 text-blue-800',
        planned: 'bg-yellow-100 text-yellow-800'
    };

    return (
        <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8, transition: { duration: 0.2 } }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            className="group relative overflow-hidden rounded-2xl bg-white border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col"
        >
            <motion.div
                className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none z-[1]"
                initial={false}
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
            />

            {/* обложка из project.images */}
            {cover && (
                <div className="relative z-0 h-48 w-full shrink-0 bg-gray-100">
                    <Image
                        src={cover}
                        alt={`${project.title} — иллюстрация`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    />
                </div>
            )}

            {project.featured && (
                <div className="absolute top-3 right-3 z-20">
                    <div className="relative">
                        <div className="w-3 h-3 bg-yellow-400 rounded-full animate-ping" />
                        <div className="absolute top-0 w-3 h-3 bg-yellow-500 rounded-full" />
                    </div>
                </div>
            )}

            <div className="relative z-10 p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-4 gap-2">
                    <div className="min-w-0">
                        <h3 className="text-xl font-bold text-gray-900 group-hover:text-accent transition-colors">
                            {project.title}
                        </h3>
                        <p className="text-gray-600 mt-1 line-clamp-2">{project.subtitle}</p>
                    </div>
                    <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${statusColors[project.status]}`}>
                        {project.status === 'completed' ? 'Завершен' :
                            project.status === 'in-progress' ? 'В работе' : 'Планируется'}
                    </span>
                </div>

                <p className="text-gray-700 mb-6 line-clamp-2">{project.shortDescription}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.slice(0, 4).map((tech) => (
                        <span
                            key={tech}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                        >
                            {tech}
                        </span>
                    ))}
                    {project.technologies.length > 4 && (
                        <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-sm">
                            +{project.technologies.length - 4}
                        </span>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 shrink-0" />
                        <span>{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 shrink-0" />
                        <span className="truncate">{project.duration}</span>
                    </div>
                    <div className="flex items-center gap-2 col-span-2 min-w-0">
                        <User className="w-4 h-4 shrink-0" />
                        <span className="truncate">{project.client}</span>
                    </div>
                    {project.budget && (
                        <div className="flex items-center gap-2 col-span-2">
                            <Award className="w-4 h-4 shrink-0" />
                            <span>{project.budget}</span>
                        </div>
                    )}
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100">
                    <button
                        type="button"
                        className="text-accent font-semibold hover:text-accent/80 transition-colors flex items-center gap-2"
                    >
                        Подробнее
                        <motion.svg
                            className="w-4 h-4"
                            animate={{ x: isHovered ? 5 : 0 }}
                            transition={{ duration: 0.2 }}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </motion.svg>
                    </button>
                </div>
            </div>
        </motion.article>
    );
}
