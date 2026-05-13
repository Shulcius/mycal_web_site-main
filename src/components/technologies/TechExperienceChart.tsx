'use client';

import { motion } from 'framer-motion';

export default function TechExperienceChart() {
    const experienceData = [
        { name: 'Next.js', years: 3, projects: 12, level: 95 },
        { name: 'React', years: 4, projects: 18, level: 98 },
        { name: 'TypeScript', years: 3, projects: 15, level: 92 },
        { name: 'Python', years: 5, projects: 10, level: 94 },
        { name: 'FastAPI', years: 2, projects: 7, level: 90 },
        { name: 'Docker', years: 3, projects: 12, level: 91 },
        { name: 'PostgreSQL', years: 4, projects: 9, level: 89 },
    ];

    return (
        <div className="space-y-6">
            {experienceData.map((tech, index) => (
                <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group"
                >
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-4">
                            <span className="font-semibold text-white min-w-[100px]">{tech.name}</span>
                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                <span>{tech.years} года</span>
                                <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                                <span>{tech.projects} проектов</span>
                            </div>
                        </div>
                        <span className="text-accent font-bold">{tech.level}%</span>
                    </div>

                    <div className="h-3 bg-white/10 rounded-full overflow-hidden relative">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${tech.level}%` }}
                            transition={{ duration: 1.5, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent to-blue-500 rounded-full group-hover:from-blue-500 group-hover:to-accent transition-all duration-300"
                        />

                        {/* Анимированные точки опыта */}
                        {Array.from({ length: tech.years }).map((_, i) => (
                            <motion.div
                                key={i}
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                transition={{ duration: 0.3, delay: index * 0.1 + i * 0.1 }}
                                viewport={{ once: true }}
                                className="absolute top-1/2 transform -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-lg"
                                style={{ left: `${(i + 1) * (100 / (tech.years + 1))}%` }}
                            />
                        ))}
                    </div>
                </motion.div>
            ))}
        </div>
    );
}