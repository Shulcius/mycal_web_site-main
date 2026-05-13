'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Brain, Palette, Cpu, Sparkles, Target, Zap, Users, BarChart, Eye } from 'lucide-react';
import { projects as portfolioProjects, type Project } from '@/data/projects';

type TeamCaseFilter = 'all' | 'ml' | 'web' | 'industrial';

function matchesTeamFilter(project: Project, filter: TeamCaseFilter) {
    if (filter === 'all') return true;
    if (filter === 'ml') return project.categories.includes('ml');
    if (filter === 'web') return project.categories.includes('web') || project.categories.includes('mobile');
    if (filter === 'industrial') {
        return project.categories.includes('industrial') || project.categories.includes('prototype');
    }
    return true;
}

function caseBadgeLabel(project: Project) {
    if (project.categories.includes('ml')) return 'AI & CV';
    if (project.categories.includes('web') || project.categories.includes('mobile')) return 'Веб и сервисы';
    if (project.categories.includes('prototype')) return 'Прототип / R&D';
    if (project.categories.includes('industrial')) return 'Промышленность';
    return 'Проект';
}

const projectTeamIds: Record<string, Array<'director' | 'designer' | 'embedded'>> = {
    'petrographic-analyzer': ['director', 'embedded', 'designer'],
    'cardiocare-telemed': ['director', 'designer'],
    'tensometer-kuzgtu': ['embedded', 'director'],
    'plastic-reel-dryer': ['embedded', 'director'],
};

export default function TeamPage() {
    const [activeFilter, setActiveFilter] = useState<TeamCaseFilter>('all');

    const projectFilters: { id: TeamCaseFilter; label: string }[] = [
        { id: 'all', label: 'Все проекты' },
        { id: 'ml', label: 'AI & CV' },
        { id: 'web', label: 'Веб и сервисы' },
        { id: 'industrial', label: 'Промышленность' },
    ];

    const caseRows = useMemo(() => {
        return portfolioProjects
            .filter((p) => matchesTeamFilter(p, activeFilter))
            .map((p) => ({
                project: p,
                teamIds: (projectTeamIds[p.id] ?? ['director']) as Array<'director' | 'designer' | 'embedded'>,
                challenge: p.challenges[0] ?? p.shortDescription,
                solution: `Стек: ${p.technologies.slice(0, 6).join(', ')}${p.technologies.length > 6 ? '…' : ''}`,
                result: p.results[0] ?? '—',
                metrics: [
                    p.status === 'completed' ? 'Сдан' : 'В работе',
                    String(p.year),
                    p.duration,
                ] as string[],
            }));
    }, [activeFilter]);

    const teamMembers = [
        {
            id: 'director' as const,
            name: 'Шуликов Константин Станиславович',
            role: 'Директор / Фаундер',
            specialization: 'ML & Computer Vision',
            tagline: 'Превращаю идеи в работающие алгоритмы',
            description: 'Отвечаю за архитектуру AI-решений и стратегию. Специализируюсь на практическом внедрении компьютерного зрения для бизнес-задач.',
            expertise: ['OpenCV', 'TensorFlow Lite', 'ONNX', 'Python', 'Архитектура ML-систем'],
            color: 'from-cyan-500 to-blue-600',
            icon: <Brain className="w-5 h-5" />,
            contribution: 'Архитектура и ML для петрографического комплекса, продуктовая разработка CardioCare',
        },
        {
            id: 'designer' as const,
            name: 'Чукичева Елизавета',
            role: 'Дизайнер',
            specialization: 'UI/UX & Брендинг',
            tagline: 'Создаю интерфейсы, которые хочется использовать',
            description: 'Проектирую user experience и визуальную коммуникацию. Упаковываю сложные технологии в простые и понятные интерфейсы.',
            expertise: ['Figma', 'Прототипирование', 'Дизайн-системы', 'Визуальный сторителлинг'],
            color: 'from-violet-500 to-purple-600',
            icon: <Palette className="w-5 h-5" />,
            contribution: 'UX/UI для промышленного ПО, телемедицинского сервиса и корпоративных материалов',
        },
        {
            id: 'embedded' as const,
            name: 'Пешков Сергей',
            role: 'Embedded Разработчик',
            specialization: 'Встраиваемые системы',
            tagline: 'Даю "мозги" железным устройствам',
            description: 'Разрабатываю ПО для микроконтроллеров. Специализация — интеграция алгоритмов компьютерного зрения на edge-устройствах.',
            expertise: ['C/C++', 'Cortex-M0+', 'FreeRTOS', 'STM32', 'Аппаратная оптимизация'],
            color: 'from-emerald-500 to-green-600',
            icon: <Cpu className="w-5 h-5" />,
            contribution: 'Встраиваемое ПО и электроника: ПАК, тензодатчик для КузГТУ, узлы сушилки',
        },
    ];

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
                            С 2023 года делаем программно-аппаратные комплексы, встраиваемые системы и сервисы.
                            Сила команды — в полном цикле: от схемы и прошивки до интерфейса и сдачи заказчику.
                        </p>

                        {/* Ключевые цифры-метрики в Pinterest-стиле */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
                            {[
                                { value: '3', label: 'года глубокой экспертизы', icon: <Target /> },
                                { value: String(portfolioProjects.length), label: 'в портфолио компании', icon: <Zap /> },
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
                        <p className="text-gray-600 max-w-2xl mx-auto mb-3">
                            Те же проекты, что в разделе{' '}
                            <Link href="/portfolio" className="text-accent font-medium hover:underline">
                                Портфолио
                            </Link>
                            . Ниже — задача, подход и результат в работе команды.
                        </p>

                        {/* Фильтры */}
                        <div className="flex flex-wrap justify-center gap-2 mb-12">
                            {projectFilters.map((filter) => (
                                <button
                                    key={filter.id}
                                    type="button"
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
                        {caseRows.map(({ project: p, teamIds, challenge, solution, result, metrics }) => {
                            const projectTeam = teamMembers.filter((m) => teamIds.includes(m.id));
                            const cover = p.images[0];
                            return (
                                <motion.div
                                    key={p.id}
                                    layout
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="group"
                                >
                                    <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 h-full flex flex-col">
                                        <div className="relative h-48 w-full shrink-0 bg-gray-100">
                                            {cover ? (
                                                <Image
                                                    src={cover}
                                                    alt={p.title}
                                                    fill
                                                    className="object-cover"
                                                    sizes="(max-width: 1024px) 100vw, 560px"
                                                />
                                            ) : null}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent pointer-events-none" />
                                            <div className="absolute top-4 left-4 z-10">
                                                <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-medium rounded-full">
                                                    {caseBadgeLabel(p)}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-6 flex flex-col flex-1">
                                            <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                                                {p.title}
                                            </h3>
                                            <p className="text-sm text-gray-500 mb-4">{p.subtitle}</p>

                                            <div className="flex items-center gap-2 mb-6">
                                                <div className="flex -space-x-2">
                                                    {projectTeam.map((member) => (
                                                        <div
                                                            key={member.id}
                                                            className={`w-8 h-8 rounded-full border-2 border-white bg-gradient-to-r ${member.color} flex items-center justify-center text-white text-xs font-medium`}
                                                            title={member.name}
                                                        >
                                                            {member.name.charAt(0)}
                                                        </div>
                                                    ))}
                                                </div>
                                                <span className="text-sm text-gray-500">
                                                    {projectTeam.map((m) => m.role.split('/')[0]).join(', ')}
                                                </span>
                                            </div>

                                            <div className="space-y-4 flex-1">
                                                <div>
                                                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                                                        <Target className="w-4 h-4 shrink-0" />
                                                        Задача
                                                    </div>
                                                    <p className="text-gray-600 text-sm">{challenge}</p>
                                                </div>

                                                <div>
                                                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                                                        <Eye className="w-4 h-4 shrink-0" />
                                                        Решение
                                                    </div>
                                                    <p className="text-gray-600 text-sm">{solution}</p>
                                                </div>

                                                <div>
                                                    <div className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-1">
                                                        <BarChart className="w-4 h-4 shrink-0" />
                                                        Результат
                                                    </div>
                                                    <p className="text-gray-600 text-sm">{result}</p>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t border-gray-200">
                                                {metrics.map((metric, idx) => (
                                                    <div
                                                        key={`${p.id}-m-${idx}`}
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