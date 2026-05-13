'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Brain, Palette, Cpu, Sparkles, Target, Zap, Users, BarChart, Code, Eye } from 'lucide-react';
import { projects } from '@/data/projects';

export default function TeamPage() {
    const [activeFilter, setActiveFilter] = useState('all');

    // Фильтр проектов по специализации
    const projectFilters = [
        { id: 'all', label: 'Все проекты' },
        { id: 'ml', label: 'AI & CV' },
        { id: 'web', label: 'Веб' },
        { id: 'embedded', label: 'Embedded' },
    ];

    // Данные о команде с акцентом на вклад в проекты
    const teamMembers = [
        {
            id: 'director',
            name: 'Шуликов Константин Станиславович',
            role: 'Директор / Фаундер',
            specialization: 'ML & Computer Vision',
            tagline: 'Превращаю идеи в работающие алгоритмы',
            description: 'Отвечаю за архитектуру AI-решений и стратегию. Специализируюсь на практическом внедрении компьютерного зрения для бизнес-задач.',
            expertise: ['OpenCV', 'TensorFlow Lite', 'ONNX', 'Python', 'Архитектура ML-систем'],
            color: 'from-cyan-500 to-blue-600',
            icon: <Brain className="w-5 h-5" />,
            contribution: 'За 3 года запустил 12+ ML-моделей в продакшн',
        },
        {
            id: 'designer',
            name: 'Чукичева Елизавета',
            role: 'Дизайнер',
            specialization: 'UI/UX & Брендинг',
            tagline: 'Создаю интерфейсы, которые хочется использовать',
            description: 'Проектирую user experience и визуальную коммуникацию. Упаковываю сложные технологии в простые и понятные интерфейсы.',
            expertise: ['Figma', 'Прототипирование', 'Дизайн-системы', 'Визуальный сторителлинг'],
            color: 'from-violet-500 to-purple-600',
            icon: <Palette className="w-5 h-5" />,
            contribution: 'Увеличила конверсию в ключевых интерфейсах на 40%+',
        },
        {
            id: 'embedded',
            name: 'Пешков Сергей',
            role: 'Embedded Разработчик',
            specialization: 'Встраиваемые системы',
            tagline: 'Даю "мозги" железным устройствам',
            description: 'Разрабатываю ПО для микроконтроллеров. Специализация — интеграция алгоритмов компьютерного зрения на edge-устройствах.',
            expertise: ['C/C++', 'Cortex-M0+', 'FreeRTOS', 'STM32', 'Аппаратная оптимизация'],
            color: 'from-emerald-500 to-green-600',
            icon: <Cpu className="w-5 h-5" />,
            contribution: 'Снизил энергопотребление устройств на 60%',
        },
    ];

    // Портфолио проектов, оформленное как кейсы
    const projects = [
        {
            id: 1,
            title: 'Система контроля качества на производстве',
            category: 'ml',
            team: ['director', 'designer', 'embedded'],
            challenge: 'Автоматический брак на конвейере с точностью выше человеческого глаза.',
            solution: 'Кастомная CNN-модель на TensorFlow Lite, развернутая на камере с чипом Cortex-M.',
            result: 'Выявление 99.7% дефектов, экономия $50к/год на ручной проверке.',
            imageColor: 'bg-gradient-to-br from-cyan-100 to-blue-100',
            metrics: ['99.7%', 'точность', '$50K', 'экономия/год'],
        },
        {
            id: 2,
            title: 'Панель управления для IoT-парка',
            category: 'web',
            team: ['designer', 'director'],
            challenge: 'Десятки тысяч устройств и непонятная куча данных для менеджеров.',
            solution: 'Дашборд на Next.js 14 с картой устройств в реальном времени и умными алертами.',
            result: 'Время на принятие решений сократилось с часов до минут.',
            imageColor: 'bg-gradient-to-br from-violet-100 to-purple-100',
            metrics: ['10K+', 'устройств', 'Минуты', 'на решение'],
        },
        {
            id: 3,
            title: 'Умный датчик для сельского хозяйства',
            category: 'embedded',
            team: ['embedded', 'director'],
            challenge: 'Анализ состояния растений прямо в поле без интернета и с годом от батареи.',
            solution: 'Кастомная плата с ML-моделью для классификации болезней растений.',
            result: 'Автономность 14 месяцев, точность диагностики — 96%.',
            imageColor: 'bg-gradient-to-br from-emerald-100 to-green-100',
            metrics: ['96%', 'точность', '14 мес.', 'от батареи'],
        },
        {
            id: 4,
            title: 'CV-модуль для роботизированной сборки',
            category: 'ml',
            team: ['director', 'embedded'],
            challenge: 'Робот не мог отличать деталь А от детали Б в плохом освещении.',
            solution: 'Гибридная модель (традиционное CV + маленькая нейросеть).',
            result: 'Надежность распознавания выросла до 99.9% в любых условиях.',
            imageColor: 'bg-gradient-to-br from-blue-100 to-cyan-100',
            metrics: ['99.9%', 'надежность', '24/7', 'работа'],
        },
    ];

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(p => p.category === activeFilter);

    return (
        <div className="min-h-screen bg-white">
            {/* Герой — Упор на философию и достижения */}
            <section className="relative overflow-hidden px-6 pt-24 pb-20 md:pb-32">
                <div className="absolute top-10 right-10 w-64 h-64 bg-cyan-100 rounded-full blur-3xl opacity-40"></div>
                <div className="absolute bottom-10 left-10 w-80 h-80 bg-violet-100 rounded-full blur-3xl opacity-30"></div>

                <div className="container relative mx-auto max-w-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center mb-16"
                    >
                        {/* Яркий акцент-бейдж */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full mb-8">
                            <Sparkles className="w-4 h-4 text-white" />
                            <span className="text-white font-medium text-sm">Команда, которая делает</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            <span className="block text-gray-900">Не большая,</span>
                            <span className="block">
                <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  а сфокусированная.
                </span>
              </span>
                        </h1>

                        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
                            За 3 года мы прошли путь от идеи до десятков внедренных решений.
                            Наша сила — в глубинном погружении в задачу и полном цикле реализации:
                            от алгоритма на микроконтроллере до интерфейса для пользователя.
                        </p>

                        {/* Ключевые цифры-метрики в Pinterest-стиле */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                            {[
                                { value: '3', label: 'года глубокой экспертизы', icon: <Target /> },
                                { value: String(projects.length), label: 'в портфолио компании', icon: <Zap /> },
                                { value: '100%', label: 'фокус на результате', icon: <BarChart /> },
                                { value: '1', label: 'единая команда', icon: <Users /> },
                            ].map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                                >
                                    <div className="flex items-center justify-center gap-3 mb-2">
                                        <div className="p-2 bg-gray-100 rounded-lg text-gray-700">
                                            {stat.icon}
                                        </div>
                                        <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                                    </div>
                                    <div className="text-sm text-gray-600">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Секция "Как мы работаем" — Визуализация процесса */}
            <section className="px-6 py-20 bg-gray-50/50">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            От проблемы — до работающего решения
                        </h2>
                        <p className="text-gray-600">
                            Мы не просто пишем код. Мы решаем бизнес-задачи, используя сильные стороны каждого участника.
                        </p>
                    </div>

                    {/* Визуальный процесс */}
                    <div className="grid md:grid-cols-3 gap-8 mb-20">
                        {[
                            {
                                step: '01',
                                title: 'Анализ и стратегия',
                                desc: 'Разбираем задачу до сути. Подбираем технологический стек, который даст максимум результата при оптимальных затратах.',
                                color: 'border-l-4 border-cyan-500',
                            },
                            {
                                step: '02',
                                title: 'Глубокая реализация',
                                desc: 'Каждый делает то, в чем силён: от тренировки модели и проектирования платы — до пиксель-перфект дизайна.',
                                color: 'border-l-4 border-blue-500',
                            },
                            {
                                step: '03',
                                title: 'Интеграция и результат',
                                desc: 'Сводим всё воедино. Тестируем в реальных условиях. Гарантируем, что решение работает так, как задумано.',
                                color: 'border-l-4 border-violet-500',
                            },
                        ].map((step, idx) => (
                            <div key={idx} className={`bg-white p-6 rounded-2xl shadow-sm ${step.color}`}>
                                <div className="text-5xl font-bold text-gray-200 mb-4">{step.step}</div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                                <p className="text-gray-600">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Сетка участников команды — Интерактивные карточки */}
            <section className="px-6 py-20">
                <div className="container mx-auto max-w-6xl">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Знакомьтесь с командой
                            </h2>
                            <p className="text-gray-600">
                                Эксперты в своей области, объединенные общей целью — создавать технологии, которые работают.
                            </p>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                            <Users className="w-4 h-4" />
                            <span>3 ключевых специалиста</span>
                        </div>
                    </div>

                    {/* Pinterest-like сетка с участниками */}
                    <div className="grid md:grid-cols-3 gap-8">
                        {teamMembers.map((member, idx) => (
                            <motion.div
                                key={member.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -5 }}
                                className="group relative"
                            >
                                {/* Карточка */}
                                <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full">
                                    {/* Верхний цветной акцент */}
                                    <div className={`h-2 bg-gradient-to-r ${member.color}`}></div>

                                    <div className="p-6">
                                        {/* Заголовок и аватар */}
                                        <div className="flex items-start gap-4 mb-6">
                                            <div className={`p-3 rounded-xl bg-gradient-to-br ${member.color} text-white`}>
                                                {member.icon}
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="text-sm font-medium text-gray-700">{member.role}</span>
                                                    <span className="text-xs text-gray-500">•</span>
                                                    <span className="text-sm text-gray-500">{member.specialization}</span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Слоган и описание */}
                                        <p className="text-gray-800 font-medium mb-3">{member.tagline}</p>
                                        <p className="text-gray-600 text-sm mb-6">{member.description}</p>

                                        {/* Ключевой вклад (главный кейс) */}
                                        <div className="mb-6 p-4 bg-gray-50 rounded-xl">
                                            <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                                                <Zap className="w-4 h-4" />
                                                Ключевой вклад
                                            </div>
                                            <p className="text-sm text-gray-600">{member.contribution}</p>
                                        </div>

                                        {/* Стек экспертизы */}
                                        <div>
                                            <h4 className="text-sm font-medium text-gray-900 mb-3">Экспертиза:</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {member.expertise.map((skill, i) => (
                                                    <span
                                                        key={i}
                                                        className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 text-xs rounded-lg"
                                                    >
                            {skill}
                          </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Портфолио проектов — Pinterest-сетка с кейсами */}
            <section className="px-6 py-20 bg-gray-50">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Наши проекты
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto mb-8">
                            Каждый проект — это решение конкретной проблемы. Мы фокусируемся на результате, который можно измерить.
                        </p>

                        {/* Фильтры */}
                        <div className="flex flex-wrap justify-center gap-2 mb-12">
                            {projectFilters.map((filter) => (
                                <button
                                    key={filter.id}
                                    onClick={() => setActiveFilter(filter.id)}
                                    className={`px-5 py-2.5 rounded-full font-medium transition-all ${
                                        activeFilter === filter.id
                                            ? 'bg-gray-900 text-white shadow-md'
                                            : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                                    }`}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Сетка проектов в стиле Pinterest (разная высота) */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                        {filteredProjects.map((project) => {
                            const projectTeam = teamMembers.filter(m => project.team.includes(m.id));
                            return (
                                <motion.div
                                    key={project.id}
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="group cursor-pointer"
                                >
                                    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full">
                                        {/* Верхняя цветная плашка */}
                                        <div className={`h-48 ${project.imageColor} relative overflow-hidden`}>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="text-5xl opacity-20">
                                                    {project.category === 'ml' && <Brain />}
                                                    {project.category === 'web' && <Code />}
                                                    {project.category === 'embedded' && <Cpu />}
                                                </div>
                                            </div>
                                            {/* Бейдж категории */}
                                            <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-medium rounded-full">
                          {projectFilters.find(f => f.id === project.category)?.label}
                        </span>
                                            </div>
                                        </div>

                                        <div className="p-6">
                                            <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                                                {project.title}
                                            </h3>

                                            {/* Участники проекта (аватарки) */}
                                            <div className="flex items-center gap-2 mb-6">
                                                <div className="flex -space-x-2">
                                                    {projectTeam.map(member => (
                                                        <div
                                                            key={member.id}
                                                            className={`w-8 h-8 rounded-full border-2 border-white bg-gradient-to-r ${member.color} flex items-center justify-center text-white text-xs`}
                                                            title={member.name}
                                                        >
                                                            {member.name.charAt(0)}
                                                        </div>
                                                    ))}
                                                </div>
                                                <span className="text-sm text-gray-500">
                          Команда: {projectTeam.map(m => m.role.split('/')[0]).join(', ')}
                        </span>
                                            </div>

                                            {/* Кейс по формуле: Задача → Решение → Результат */}
                                            <div className="space-y-4">
                                                <div>
                                                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                                                        <Target className="w-4 h-4" />
                                                        Задача
                                                    </div>
                                                    <p className="text-gray-600 text-sm">{project.challenge}</p>
                                                </div>

                                                <div>
                                                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                                                        <Eye className="w-4 h-4" />
                                                        Решение
                                                    </div>
                                                    <p className="text-gray-600 text-sm">{project.solution}</p>
                                                </div>

                                                <div>
                                                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                                                        <BarChart className="w-4 h-4" />
                                                        Результат
                                                    </div>
                                                    <p className="text-gray-600 text-sm">{project.result}</p>
                                                </div>
                                            </div>

                                            {/* Метрики в виде стикеров */}
                                            <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-gray-200">
                                                {project.metrics.map((metric, idx) => (
                                                    <div
                                                        key={idx}
                                                        className={`px-3 py-1.5 rounded-lg ${
                                                            idx % 2 === 0
                                                                ? 'bg-cyan-50 text-cyan-700'
                                                                : 'bg-gray-100 text-gray-700'
                                                        } text-sm font-medium`}
                                                    >
                                                        {metric}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div>
    );
}