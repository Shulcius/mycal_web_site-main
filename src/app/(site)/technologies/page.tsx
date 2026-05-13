'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Cpu, Brain, Code, CpuIcon, Database, Zap, Smartphone, Terminal } from 'lucide-react';
import { projects, allTechnologies } from '@/data/projects';

export default function TechnologiesPage() {
    const [activeTab, setActiveTab] = useState('ml-cv');
    const completedPortfolio = projects.filter((p) => p.status === 'completed').length;

    const techStack = {
        'ml-cv': {
            title: 'Машинное обучение & Computer Vision',
            icon: <Brain className="w-6 h-6" />,
            description: 'Специализируемся на практическом применении AI для реальных задач',
            technologies: [
                {
                    name: 'OpenCV',
                    level: 92,
                    description: 'Обработка изображений и видео в реальном времени',
                    projects: 8,
                    color: 'from-green-500 to-emerald-500'
                },
                {
                    name: 'TensorFlow Lite',
                    level: 88,
                    description: 'Запуск нейросетей на встраиваемых устройствах',
                    projects: 5,
                    color: 'from-orange-500 to-red-500'
                },
                {
                    name: 'ONNX Runtime',
                    level: 85,
                    description: 'Оптимизация моделей для разных платформ',
                    projects: 4,
                    color: 'from-purple-500 to-pink-500'
                },
                {
                    name: 'Scikit-learn',
                    level: 90,
                    description: 'Классические ML алгоритмы для задач аналитики',
                    projects: 6,
                    color: 'from-blue-500 to-cyan-500'
                },
                {
                    name: 'YOLOv8',
                    level: 87,
                    description: 'Детекция объектов в реальном времени',
                    projects: 3,
                    color: 'from-yellow-500 to-amber-500'
                },
                {
                    name: 'MediaPipe',
                    level: 82,
                    description: 'Работа с человеческими позами и жестами',
                    projects: 2,
                    color: 'from-indigo-500 to-purple-500'
                }
            ]
        },
        'web': {
            title: 'Современный веб',
            icon: <Code className="w-6 h-6" />,
            description: 'Быстрые и отзывчивые интерфейсы на современных технологиях',
            technologies: [
                {
                    name: 'Next.js 14',
                    level: 95,
                    description: 'Full-stack фреймворк с App Router',
                    projects: 12,
                    color: 'from-gray-800 to-black'
                },
                {
                    name: 'React 18',
                    level: 98,
                    description: 'Библиотека для создания UI',
                    projects: 15,
                    color: 'from-cyan-500 to-blue-500'
                },
                {
                    name: 'TypeScript',
                    level: 92,
                    description: 'Типизированный JavaScript',
                    projects: 10,
                    color: 'from-blue-600 to-blue-800'
                },
                {
                    name: 'Tailwind CSS',
                    level: 96,
                    description: 'Utility-first CSS фреймворк',
                    projects: 9,
                    color: 'from-teal-500 to-cyan-500'
                },
                {
                    name: 'Framer Motion',
                    level: 88,
                    description: 'Библиотека анимаций',
                    projects: 7,
                    color: 'from-pink-500 to-rose-500'
                },
                {
                    name: 'PostgreSQL',
                    level: 89,
                    description: 'Надежная реляционная БД',
                    projects: 5,
                    color: 'from-blue-400 to-indigo-500'
                }
            ]
        },
        'embedded': {
            title: 'Встраиваемые системы',
            icon: <CpuIcon className="w-6 h-6" />,
            description: 'Разработка для микроконтроллеров Cortex-M',
            technologies: [
                {
                    name: 'Cortex-M0+',
                    level: 91,
                    description: 'Энергоэффективные микроконтроллеры',
                    projects: 6,
                    color: 'from-green-600 to-emerald-600'
                },
                {
                    name: 'FreeRTOS',
                    level: 85,
                    description: 'Реал-тайм ОС для встраиваемых систем',
                    projects: 4,
                    color: 'from-red-500 to-orange-500'
                },
                {
                    name: 'CMSIS',
                    level: 87,
                    description: 'Стандартные интерфейсы ARM Cortex',
                    projects: 5,
                    color: 'from-blue-700 to-blue-900'
                },
                {
                    name: 'C/C++',
                    level: 94,
                    description: 'Системное программирование',
                    projects: 8,
                    color: 'from-purple-600 to-purple-800'
                },
                {
                    name: 'STM32 HAL',
                    level: 83,
                    description: 'Абстракция железа STM32',
                    projects: 3,
                    color: 'from-green-700 to-green-900'
                },
                {
                    name: 'ESP32',
                    level: 79,
                    description: 'Микроконтроллеры с Wi-Fi/BT',
                    projects: 2,
                    color: 'from-red-700 to-red-900'
                }
            ]
        },
        'tools': {
            title: 'Инструменты & Инфраструктура',
            icon: <Terminal className="w-6 h-6" />,
            description: 'Простой и эффективный стек для разработки',
            technologies: [
                {
                    name: 'Docker',
                    level: 91,
                    description: 'Контейнеризация приложений',
                    projects: 8,
                    color: 'from-blue-500 to-cyan-500'
                },
                {
                    name: 'Python',
                    level: 94,
                    description: 'Основной язык для ML и скриптов',
                    projects: 10,
                    color: 'from-yellow-500 to-amber-500'
                },
                {
                    name: 'FastAPI',
                    level: 90,
                    description: 'Асинхронный Python-фреймворк',
                    projects: 5,
                    color: 'from-green-500 to-emerald-500'
                },
                {
                    name: 'Git',
                    level: 97,
                    description: 'Контроль версий',
                    projects: 'all',
                    color: 'from-orange-500 to-red-500'
                },
                {
                    name: 'SQLite',
                    level: 88,
                    description: 'Встраиваемая БД для небольших проектов',
                    projects: 4,
                    color: 'from-gray-500 to-gray-700'
                },
                {
                    name: 'Nginx',
                    level: 86,
                    description: 'Веб-сервер и прокси',
                    projects: 6,
                    color: 'from-green-600 to-green-800'
                }
            ]
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
            {/* Герой-секция */}
            <div className="relative overflow-hidden">
                {/* Фоновые элементы */}
                <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30" />
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-20" />

                <div className="container relative mx-auto px-6 py-24">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center max-w-4xl mx-auto"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full mb-8">
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                            <span className="text-blue-600 font-medium">Наш стек технологий</span>
                        </div>

                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-transparent">
                Просто.
              </span>
                            <br />
                            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Современно.
              </span>
                            <br />
                            <span className="text-gray-800">Эффективно.</span>
                        </h1>

                        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                            Мы — маленькая команда, которая фокусируется на том, что умеет делать лучше всего:
                            машинное зрение, современный веб и встраиваемые системы.
                        </p>

                        <div className="flex flex-wrap justify-center gap-6 mb-16"> {/* Увеличили отступ до mb-16 */}
                            {[
                                { value: '3', label: 'Основных направления', color: 'border-blue-200 bg-blue-50 text-blue-700' },
                                { value: String(allTechnologies.length), label: 'Ключевых технологий', color: 'border-purple-200 bg-purple-50 text-purple-700' },
                                { value: String(completedPortfolio), label: 'Завершённых проектов', color: 'border-green-200 bg-green-50 text-green-700' },
                                { value: '100%', label: 'Фокус на качестве', color: 'border-amber-200 bg-amber-50 text-amber-700' },
                            ].map((stat, idx) => (
                                <div key={idx} className={`px-6 py-4 rounded-xl border ${stat.color}`}>
                                    <div className="text-2xl font-bold mb-1">{stat.value}</div>
                                    <div className="text-sm">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Основной контент */}
            <div className="container mx-auto px-6 pb-24">
                {/* Навигация - УВЕЛИЧИЛИ ОТСТУП СВЕРХУ */}
                <div className="max-w-4xl mx-auto mb-16 pt-8"> {/* Добавили pt-8 и mb-16 */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12"> {/* Увеличили mb до 12 */}
                        {Object.entries(techStack).map(([key, category]) => (
                            <button
                                key={key}
                                onClick={() => setActiveTab(key)}
                                className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                                    activeTab === key
                                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}
                            >
                                {category.icon}
                                {key === 'ml-cv' ? 'ML & CV' :
                                    key === 'embedded' ? 'Embedded' :
                                        key === 'tools' ? 'Инструменты' : category.title.split('&')[0].trim()}
                            </button>
                        ))}
                    </div>

                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            {techStack[activeTab as keyof typeof techStack].title}
                        </h2>
                        <p className="text-gray-600 text-lg">
                            {techStack[activeTab as keyof typeof techStack].description}
                        </p>
                    </div>
                </div>

                {/* Сетка технологий */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-20">
                    {techStack[activeTab as keyof typeof techStack].technologies.map((tech: any, index: number) => (
                        <motion.div
                            key={tech.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            whileHover={{ y: -5 }}
                            className="group relative bg-white rounded-2xl p-6 border border-gray-200 hover:border-blue-200 transition-all hover:shadow-xl"
                        >
                            {/* Заголовок */}
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">{tech.name}</h3>
                                    <div className="flex items-center gap-2">
                                        <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${tech.color}`} />
                                        <span className="text-sm text-gray-500">
                      {typeof tech.projects === 'string' ? tech.projects : `${tech.projects} проект${tech.projects !== 1 ? 'ов' : ''}`}
                    </span>
                                    </div>
                                </div>
                                <div className="text-2xl font-bold text-gray-800">
                                    {tech.level}%
                                </div>
                            </div>

                            {/* Описание */}
                            <p className="text-gray-600 mb-6">
                                {tech.description}
                            </p>

                            {/* Прогресс-бар */}
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-gray-500">Экспертиза</span>
                                    <span className="font-semibold">
                    {tech.level >= 90 ? 'Эксперт' : tech.level >= 75 ? 'Продвинутый' : 'Средний'}
                  </span>
                                </div>
                                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${tech.level}%` }}
                                        transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                                        className={`h-full bg-gradient-to-r ${tech.color} rounded-full`}
                                    />
                                </div>
                            </div>

                            {/* Декор */}
                            <div className="absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.div>
                    ))}
                </div>

                {/* Наше преимущество */}
                <div className="max-w-4xl mx-auto mb-20">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full mb-6">
                            <Zap className="w-4 h-4 text-blue-600" />
                            <span className="text-blue-600 font-medium">Наш подход</span>
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">
                            Фокус на качестве, а не количестве
                        </h2>
                        <p className="text-gray-600 text-lg">
                            Мы не гоняемся за модными фреймворками. Выбираем проверенные технологии,
                            которые реально работают в продакшене.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                title: 'Практический опыт',
                                description: 'Каждая технология в нашем стеке проверена в реальных проектах',
                                icon: '✅',
                                color: 'bg-green-50 border-green-200'
                            },
                            {
                                title: 'Минимализм',
                                description: 'Используем только необходимые инструменты без лишней сложности',
                                icon: '⚡',
                                color: 'bg-blue-50 border-blue-200'
                            },
                            {
                                title: 'Фокус на задаче',
                                description: 'Подбираем стек под конкретную задачу, а не наоборот',
                                icon: '🎯',
                                color: 'bg-purple-50 border-purple-200'
                            }
                        ].map((principle, idx) => (
                            <div key={idx} className={`p-6 rounded-2xl border ${principle.color}`}>
                                <div className="text-3xl mb-4">{principle.icon}</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{principle.title}</h3>
                                <p className="text-gray-600">{principle.description}</p>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}