'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FilterBar from '@/components/portfolio/FilterBar';
import ProjectCard from '@/components/portfolio/ProjectCard';
import ProjectModal from '@/components/portfolio/ProjectModal';
import { projects, allTechnologies, ProjectCategory } from '@/data/projects';

export default function PortfolioPage() {
    const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTech, setSelectedTech] = useState<string[]>([]);
    const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const completedCount = useMemo(
        () => projects.filter((p) => p.status === 'completed').length,
        []
    );

    // Фильтрация проектов
    const filteredProjects = useMemo(() => {
        return projects.filter(project => {
            // По категории
            if (activeCategory !== 'all' && !project.categories.includes(activeCategory)) {
                return false;
            }

            // По поисковому запросу
            if (searchQuery) {
                const query = searchQuery.toLowerCase();
                const matchesSearch =
                    project.title.toLowerCase().includes(query) ||
                    project.subtitle.toLowerCase().includes(query) ||
                    project.shortDescription.toLowerCase().includes(query) ||
                    project.technologies.some(tech => tech.toLowerCase().includes(query));
                if (!matchesSearch) return false;
            }

            // По технологиям
            if (selectedTech.length > 0) {
                const hasAllTech = selectedTech.every(tech =>
                    project.technologies.some(pTech => pTech.toLowerCase() === tech.toLowerCase())
                );
                if (!hasAllTech) return false;
            }

            return true;
        });
    }, [activeCategory, searchQuery, selectedTech]);

    // Обработчики
    const handleTechToggle = (tech: string) => {
        setSelectedTech(prev =>
            prev.includes(tech)
                ? prev.filter(t => t !== tech)
                : [...prev, tech]
        );
    };

    const clearFilters = () => {
        setActiveCategory('all');
        setSearchQuery('');
        setSelectedTech([]);
    };

    const openProjectModal = (project: (typeof projects)[0]) => {
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">
            {/* Герой-секция */}
            <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-white py-20">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            Наше <span className="text-accent">портфолио</span>
                        </h1>
                        <p className="text-xl text-gray-300 mb-8">
                            Реальные проекты, созданные для решения сложных бизнес-задач.
                            От промышленной автоматизации до современных веб-платформ.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg">
                                <span className="font-semibold">{projects.length}</span> проектов
                            </div>
                            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg">
                                <span className="font-semibold">{allTechnologies.length}</span> технологий
                            </div>
                            <div className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-lg">
                                <span className="font-semibold">{completedCount}</span> сдано
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Анимированные фоновые элементы */}
                <motion.div
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 5, 0]
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="absolute top-20 right-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl"
                />
            </section>

            {/* Основной контент */}
            <div className="container mx-auto px-6 py-12">
                <FilterBar
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    technologies={allTechnologies}
                    selectedTech={selectedTech}
                    onTechToggle={handleTechToggle}
                    clearFilters={clearFilters}
                />

                {/* Статистика фильтров */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mb-8 flex items-center justify-between"
                >
                    <div>
            <span className="text-gray-600">
              Найдено проектов: <span className="font-bold">{filteredProjects.length}</span>
            </span>
                        {(activeCategory !== 'all' || selectedTech.length > 0 || searchQuery) && (
                            <button
                                onClick={clearFilters}
                                className="ml-4 text-sm text-accent hover:text-accent/80 transition-colors"
                            >
                                Сбросить фильтры
                            </button>
                        )}
                    </div>
                </motion.div>

                {/* Сетка проектов */}
                <AnimatePresence mode="wait">
                    {filteredProjects.length > 0 ? (
                        <motion.div
                            key="projects-grid"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {filteredProjects.map((project, index) => (
                                <div
                                    key={project.id}
                                    onClick={() => openProjectModal(project)}
                                    className="cursor-pointer"
                                >
                                    <ProjectCard project={project} index={index} />
                                </div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="no-results"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            className="text-center py-20"
                        >
                            <div className="text-6xl mb-6">🔍</div>
                            <h3 className="text-2xl font-bold mb-4">Проекты не найдены</h3>
                            <p className="text-gray-600 max-w-md mx-auto mb-8">
                                Попробуйте изменить параметры фильтрации или очистить все фильтры
                            </p>
                            <button
                                onClick={clearFilters}
                                className="px-6 py-3 bg-accent text-white rounded-xl hover:bg-accent/90 transition-colors"
                            >
                                Очистить фильтры
                            </button>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Инфографика внизу */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 glass-card rounded-2xl p-8"
                >
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-accent mb-2">{completedCount}</div>
                            <div className="text-gray-600">Завершённых проектов</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-accent mb-2">{allTechnologies.length}</div>
                            <div className="text-gray-600">Технологий в стеке</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-accent mb-2">100%</div>
                            <div className="text-gray-600">Ответственность за результат</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-accent mb-2">2 года</div>
                            <div className="text-gray-600">Опыта работы</div>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Модальное окно проекта */}
            <ProjectModal
                project={selectedProject}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </div>
    );
}