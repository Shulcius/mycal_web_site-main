'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

export default function TechComparison() {
    const [comparison, setComparison] = useState({
        tech1: 'Next.js',
        tech2: 'React',
    });

    const comparisonData = {
        'Next.js': {
            pros: ['SSR из коробки', 'Оптимизация SEO', 'Встроенный роутинг', 'Оптимизация изображений'],
            cons: ['Сложнее настраивать', 'Больше bundle size', 'Требует Node.js'],
            bestFor: ['Корпоративные сайты', 'E-commerce', 'Приложения с SEO'],
        },
        'React': {
            pros: ['Гибкость', 'Большое комьюнити', 'Много готовых компонентов', 'Легковесный'],
            cons: ['Нужна дополнительная настройка', 'SEO сложнее', 'Нет встроенного роутинга'],
            bestFor: ['SPA приложения', 'Внутренние системы', 'Прототипирование'],
        },
        'TypeScript': {
            pros: ['Типобезопасность', 'Лучшая поддержка IDE', 'Раннее выявление ошибок', 'Улучшенная документация'],
            cons: ['Дополнительное время на настройку', 'Кривая обучения', 'Больше boilerplate'],
            bestFor: ['Крупные проекты', 'Командная разработка', 'Долгосрочная поддержка'],
        },
        'Python': {
            pros: ['Простой синтаксис', 'Богатые библиотеки', 'Быстрое прототипирование', 'AI/ML возможности'],
            cons: ['Медленнее чем Go/Rust', 'GIL ограничения', 'Потребление памяти'],
            bestFor: ['Data Science', 'Бэкенд API', 'Автоматизация', 'Прототипы'],
        },
    };

    return (
        <div className="glass-card rounded-2xl p-6">
            <div className="flex flex-col md:flex-row gap-6 mb-8">
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-400 mb-2">Технология 1</label>
                    <select
                        value={comparison.tech1}
                        onChange={(e) => setComparison({ ...comparison, tech1: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                        {Object.keys(comparisonData).map((tech) => (
                            <option key={tech} value={tech}>{tech}</option>
                        ))}
                    </select>
                </div>

                <div className="flex items-center justify-center">
                    <div className="text-2xl text-gray-400">VS</div>
                </div>

                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-400 mb-2">Технология 2</label>
                    <select
                        value={comparison.tech2}
                        onChange={(e) => setComparison({ ...comparison, tech2: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-accent"
                    >
                        {Object.keys(comparisonData).map((tech) => (
                            <option key={tech} value={tech}>{tech}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Колонка 1 */}
                <div>
                    <h3 className="text-xl font-bold text-white mb-6 text-center">{comparison.tech1}</h3>

                    <div className="space-y-6">
                        <div>
                            <h4 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
                                <span>✓</span> Преимущества
                            </h4>
                            <ul className="space-y-2">
                                {comparisonData[comparison.tech1 as keyof typeof comparisonData].pros.map((pro, idx) => (
                                    <motion.li
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex items-start gap-2 text-gray-300"
                                    >
                                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2"></div>
                                        {pro}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
                                <span>✗</span> Ограничения
                            </h4>
                            <ul className="space-y-2">
                                {comparisonData[comparison.tech1 as keyof typeof comparisonData].cons.map((con, idx) => (
                                    <motion.li
                                        key={idx}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex items-start gap-2 text-gray-300"
                                    >
                                        <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></div>
                                        {con}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Колонка 2 */}
                <div>
                    <h3 className="text-xl font-bold text-white mb-6 text-center">{comparison.tech2}</h3>

                    <div className="space-y-6">
                        <div>
                            <h4 className="font-semibold text-green-400 mb-3 flex items-center gap-2">
                                <span>✓</span> Преимущества
                            </h4>
                            <ul className="space-y-2">
                                {comparisonData[comparison.tech2 as keyof typeof comparisonData].pros.map((pro, idx) => (
                                    <motion.li
                                        key={idx}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex items-start gap-2 text-gray-300"
                                    >
                                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2"></div>
                                        {pro}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
                                <span>✗</span> Ограничения
                            </h4>
                            <ul className="space-y-2">
                                {comparisonData[comparison.tech2 as keyof typeof comparisonData].cons.map((con, idx) => (
                                    <motion.li
                                        key={idx}
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                        className="flex items-start gap-2 text-gray-300"
                                    >
                                        <div className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2"></div>
                                        {con}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Рекомендации */}
            <div className="mt-8 pt-8 border-t border-white/10">
                <h4 className="font-semibold text-accent mb-4 text-center">Рекомендации по выбору</h4>
                <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-white/5 rounded-xl">
                        <h5 className="font-medium text-white mb-2">{comparison.tech1} лучше подходит для:</h5>
                        <ul className="space-y-1">
                            {comparisonData[comparison.tech1 as keyof typeof comparisonData].bestFor.map((use, idx) => (
                                <li key={idx} className="text-sm text-gray-400">• {use}</li>
                            ))}
                        </ul>
                    </div>
                    <div className="p-4 bg-white/5 rounded-xl">
                        <h5 className="font-medium text-white mb-2">{comparison.tech2} лучше подходит для:</h5>
                        <ul className="space-y-1">
                            {comparisonData[comparison.tech2 as keyof typeof comparisonData].bestFor.map((use, idx) => (
                                <li key={idx} className="text-sm text-gray-400">• {use}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}