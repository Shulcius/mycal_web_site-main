'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface TechItem {
  name: string;
  level: number;
  icon: string;
  description: string;
  projects: number;
}

interface TechGridProps {
  techStack: Record<string, TechItem[]>;
  activeCategory: string;
}

export default function InteractiveTechGrid({ techStack, activeCategory }: TechGridProps) {
  const [selectedTech, setSelectedTech] = useState<TechItem | null>(null);

  const getFilteredTech = () => {
    if (activeCategory === 'all') {
      return Object.values(techStack).flat();
    }
    return techStack[activeCategory] || [];
  };

  const filteredTech = getFilteredTech();

  return (
    <div className="space-y-8">
      {/* Сетка технологий */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredTech.map((tech, index) => (
          <motion.div
            key={tech.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            whileHover={{ y: -5, transition: { duration: 0.2 } }}
            onClick={() => setSelectedTech(tech)}
            className="group relative cursor-pointer"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="relative glass-card p-6 rounded-2xl border border-white/10 group-hover:border-accent/30 transition-all duration-300">
              {/* Заголовок и иконка */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{tech.icon}</div>
                  <h3 className="font-bold text-white text-lg">{tech.name}</h3>
                </div>
                <div className="text-sm text-gray-400">
                  {tech.projects} проект{tech.projects !== 1 ? 'ов' : ''}
                </div>
              </div>

              {/* Прогресс-бар */}
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Уровень владения</span>
                  <span className="text-accent font-semibold">{tech.level}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${tech.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-full bg-gradient-to-r from-accent to-blue-500 rounded-full"
                  />
                </div>
              </div>

              {/* Описание */}
              <p className="text-gray-400 text-sm line-clamp-2">
                {tech.description}
              </p>

              {/* Ховер-эффект */}
              <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Детали выбранной технологии */}
      {selectedTech && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-2xl p-6 mt-8"
        >
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="text-4xl">{selectedTech.icon}</div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{selectedTech.name}</h3>
                <p className="text-gray-400">{selectedTech.description}</p>
              </div>
            </div>
            <button
              onClick={() => setSelectedTech(null)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              ✕
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-white mb-3">Статистика использования</h4>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-400">Уровень экспертизы</span>
                    <span className="text-accent">{selectedTech.level}%</span>
                  </div>
                  <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-accent to-blue-500 rounded-full"
                      style={{ width: `${selectedTech.level}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <span className="text-gray-400">Проектов с технологией</span>
                  <span className="text-white font-bold">{selectedTech.projects}</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-3">Типичные задачи</h4>
              <ul className="space-y-2">
                {[
                  'Разработка высоконагруженных приложений',
                  'Создание пользовательских интерфейсов',
                  'Оптимизация производительности',
                  'Интеграция со сторонними сервисами',
                ].map((task, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-gray-400">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                    {task}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}