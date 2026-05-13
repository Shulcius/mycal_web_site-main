'use client';

import { projects } from '@/data/projects';
import TechBadge from '../ui/TechBadge';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const projectImages = [
    {
        src: '/projects/petro-complex-1.jpg',
        alt: 'Программно-аппаратный комплекс для петрографического анализа в лаборатории от ООО Микоал',
        title: 'Общий вид установки'
    },
    {
        src: '/projects/petro-complex-2.jpg',
        alt: 'Интерфейс программы анализа угольных брикетов с графиками и показателями',
        title: 'Программный интерфейс'
    },
    {
        src: '/projects/scheme.png',
        alt: 'Схема работы петрографического анализатора от ООО Микоал',
        title: 'Общий вид интерфйса'
    }
];

export default function ProjectShowcase() {
    const [activeView, setActiveView] = useState<'overview' | 'tech' | 'results' | 'challenges' | 'gallery'>('overview');
    const [selectedImage, setSelectedImage] = useState(0);

    // Берем первый проект (петрографический анализатор)
    const project = projects.find(p => p.id === 'petrographic-analyzer') || projects[0];

    const views = [
        { id: 'overview', label: 'Обзор проекта', icon: '📋' },
        { id: 'tech', label: 'Технологии', icon: '⚙️' },
        { id: 'gallery', label: 'Фотографии', icon: '📸' },
        { id: 'results', label: 'Результаты', icon: '📊' },
        { id: 'challenges', label: 'Задачи', icon: '🎯' },
    ];

    return (
        <section id="project" className="section-spacing bg-surface">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
          <span className="inline-block px-5 py-2 bg-accent text-white rounded-full text-sm font-semibold mb-6 shadow-lg">
            Коммерческий проект 2024
          </span>
                    <h2 className="text-4xl md:text-6xl font-bold mb-6">
                        {project.title}
                        <span className="block text-2xl md:text-3xl text-muted mt-4 font-normal">
              {project.subtitle}
            </span>
                    </h2>
                    <p className="text-xl text-muted max-w-3xl mx-auto">
                        {project.shortDescription}
                    </p>
                </div>

                <div className="glass-card rounded-3xl overflow-hidden shadow-2xl">
                    <div className="p-8 border-b border-gray-100">
                        <div className="flex flex-wrap gap-6 mb-6">
                            <div className="flex items-center space-x-3">
                                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                <div>
                                    <div className="text-sm text-muted">Статус</div>
                                    <div className="font-semibold">Завершен</div>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                                    <span className="text-accent font-bold">{project.year}</span>
                                </div>
                                <div>
                                    <div className="text-sm text-muted">Год реализации</div>
                                    <div className="font-semibold">{project.year}</div>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3">
                                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                                    <span className="text-blue-600 font-bold">{project.duration.split(' ')[0]}</span>
                                </div>
                                <div>
                                    <div className="text-sm text-muted">Длительность</div>
                                    <div className="font-semibold">{project.duration}</div>
                                </div>
                            </div>
                        </div>

                        <p className="text-lg text-gray-700 leading-relaxed">
                            {project.fullDescription}
                        </p>
                    </div>

                    <div className="border-b border-gray-100">
                        <div className="flex overflow-x-auto px-8">
                            {views.map((view) => (
                                <button
                                    key={view.id}
                                    onClick={() => setActiveView(view.id as any)}
                                    className={cn(
                                        "flex items-center space-x-3 px-6 py-4 font-medium whitespace-nowrap",
                                        "transition-all duration-300 hover:bg-gray-50",
                                        activeView === view.id
                                            ? 'text-accent border-b-2 border-accent'
                                            : 'text-muted hover:text-primary'
                                    )}
                                >
                                    <span className="text-xl">{view.icon}</span>
                                    <span>{view.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-8">
                        {activeView === 'overview' && (
                            <div className="space-y-8">
                                <div>
                                    <h3 className="text-2xl font-bold mb-4">Основные характеристики</h3>
                                    <ul className="space-y-3">
                                        {/* ИСПРАВЛЕНО: используем results вместо features */}
                                        {project.results.map((result, idx) => (
                                            <li key={idx} className="flex items-start">
                                                <div className="w-6 h-6 bg-accent/10 rounded-full flex items-center justify-center mr-3 mt-1">
                                                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                                                </div>
                                                <span>{result}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        )}

                        {activeView === 'tech' && (
                            <div>
                                <h3 className="text-2xl font-bold mb-6">Использованные технологии</h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                                    {/* ИСПРАВЛЕНО: теперь technologies - это массив строк */}
                                    {project.technologies.map((tech, idx) => (
                                        <div
                                            key={idx}
                                            className="inline-flex items-center px-4 py-2 bg-gray-100 text-gray-800 rounded-xl border border-gray-200 text-sm font-medium"
                                        >
                                            {tech}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeView === 'gallery' && (
                            <div className="space-y-8">
                                <h3 className="text-2xl font-bold mb-6">Фотографии комплекса</h3>

                                <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-100">
                                    {projectImages[selectedImage] && (
                                        <Image
                                            src={projectImages[selectedImage].src}
                                            alt={projectImages[selectedImage].alt}
                                            fill
                                            className="object-contain p-4"
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                                            priority={selectedImage === 0}
                                        />
                                    )}
                                    <div className="absolute bottom-4 left-4 bg-black/70 text-white px-4 py-2 rounded-lg">
                                        {projectImages[selectedImage]?.title}
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
                                    {projectImages.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setSelectedImage(idx)}
                                            className={cn(
                                                "relative aspect-square rounded-xl overflow-hidden border-2 transition-all",
                                                selectedImage === idx
                                                    ? "border-accent scale-105"
                                                    : "border-gray-200 hover:border-gray-300"
                                            )}
                                        >
                                            <Image
                                                src={img.src}
                                                alt={img.alt}
                                                fill
                                                className="object-cover"
                                                sizes="(max-width: 768px) 33vw, (max-width: 1200px) 25vw, 200px"
                                            />
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeView === 'results' && (
                            <div>
                                <h3 className="text-2xl font-bold mb-6">Количественные результаты</h3>
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {/* ИСПРАВЛЕНО: показываем результаты как карточки */}
                                    {project.results.map((result, idx) => (
                                        <div key={idx} className="glass-card p-6 rounded-2xl hover-lift">
                                            <div className="text-3xl font-bold text-accent mb-2">✓</div>
                                            <div className="text-gray-700">{result}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {activeView === 'challenges' && (
                            <div className="space-y-6">
                                <h3 className="text-2xl font-bold mb-6">Решенные технические задачи</h3>
                                {project.challenges.map((challenge, idx) => (
                                    <div key={idx} className="flex items-start p-4 bg-gradient-to-r from-gray-50 to-white rounded-2xl border">
                                        <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                                            <span className="text-accent font-bold">{idx + 1}</span>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold mb-2">Задача #{idx + 1}</h4>
                                            <p className="text-gray-700">{challenge}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    )
}