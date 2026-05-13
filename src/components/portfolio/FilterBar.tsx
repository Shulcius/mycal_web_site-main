'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ProjectCategory, allCategories } from '@/data/projects';
import { Filter, X, Search } from 'lucide-react'; // Добавили Search иконку
import { useState } from 'react';

interface FilterBarProps {
    activeCategory: ProjectCategory;
    onCategoryChange: (category: ProjectCategory) => void;
    searchQuery: string;
    onSearchChange: (query: string) => void;
    technologies: string[];
    selectedTech: string[];
    onTechToggle: (tech: string) => void;
    clearFilters: () => void;
}

export default function FilterBar({
                                      activeCategory,
                                      onCategoryChange,
                                      searchQuery,
                                      onSearchChange,
                                      technologies,
                                      selectedTech,
                                      onTechToggle,
                                      clearFilters
                                  }: FilterBarProps) {
    const [isFiltersOpen, setIsFiltersOpen] = useState(false);
    const hasActiveFilters = activeCategory !== 'all' || selectedTech.length > 0 || searchQuery;

    return (
        <div className="sticky top-24 z-40 mb-12">
            <div className="glass-card rounded-2xl p-6">
                {/* Заголовок и кнопка мобильных фильтров */}
                <div className="flex items-center justify-between mb-6">
                    <div>
                        <h2 className="text-2xl font-bold">Наши проекты</h2>
                        <p className="text-gray-600">Исследуйте наш опыт в различных областях</p>
                    </div>
                    <button
                        onClick={() => setIsFiltersOpen(!isFiltersOpen)}
                        className="md:hidden p-3 bg-gray-100 rounded-lg"
                    >
                        <Filter className="w-5 h-5" />
                    </button>
                </div>

                {/* Поиск с иконкой СЛЕВА */}
                <div className="relative mb-6">
                    <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                        <Search className="w-5 h-5" /> {/* Иконка поиска */}
                    </div>
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Поиск проектов по названию, технологиям..."
                        className="w-full px-4 py-3 pl-12 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                    />
                </div>

                {/* Фильтры (десктоп) */}
                <div className="hidden md:block">
                    <FilterContent
                        activeCategory={activeCategory}
                        onCategoryChange={onCategoryChange}
                        technologies={technologies}
                        selectedTech={selectedTech}
                        onTechToggle={onTechToggle}
                        hasActiveFilters={hasActiveFilters}
                        clearFilters={clearFilters}
                    />
                </div>

                {/* Мобильные фильтры */}
                <AnimatePresence>
                    {isFiltersOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden overflow-hidden"
                        >
                            <div className="pt-6 border-t border-gray-200">
                                <FilterContent
                                    activeCategory={activeCategory}
                                    onCategoryChange={onCategoryChange}
                                    technologies={technologies}
                                    selectedTech={selectedTech}
                                    onTechToggle={onTechToggle}
                                    hasActiveFilters={hasActiveFilters}
                                    clearFilters={clearFilters}
                                />
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

function FilterContent({
                           activeCategory,
                           onCategoryChange,
                           technologies,
                           selectedTech,
                           onTechToggle,
                           hasActiveFilters,
                           clearFilters
                       }: any) {
    return (
        <>
            {/* Категории */}
            <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-4">Категории</h3>
                <div className="flex flex-wrap gap-2">
                    {allCategories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => onCategoryChange(category.id)}
                            className={`px-4 py-2 rounded-lg transition-all ${
                                activeCategory === category.id
                                    ? 'bg-accent text-white shadow-md'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {category.label}
                            <span className="ml-2 text-xs opacity-75">({category.count})</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Технологии */}
            <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-4">Технологии</h3>
                <div className="flex flex-wrap gap-2">
                    {technologies.slice(0, 10).map((tech: string) => (
                        <button
                            key={tech}
                            onClick={() => onTechToggle(tech)}
                            className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                                selectedTech.includes(tech)
                                    ? 'bg-accent text-white'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                            }`}
                        >
                            {tech}
                        </button>
                    ))}
                    {technologies.length > 10 && (
                        <span className="px-3 py-1.5 text-sm text-gray-500">
              +{technologies.length - 10} еще
            </span>
                    )}
                </div>
            </div>

            {/* Очистка фильтров */}
            {hasActiveFilters && (
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={clearFilters}
                    className="flex items-center gap-2 px-4 py-2 text-red-600 hover:text-red-700 transition-colors"
                >
                    <X className="w-4 h-4" />
                    Очистить фильтры
                </motion.button>
            )}
        </>
    );
}