const services = [
    {
        title: 'Разработка ПО',
        description: 'Создание программного обеспечения под ключ: от проектирования до внедрения',
        icon: '💻',
        features: ['Веб-приложения', 'Десктопные решения', 'Мобильные приложения', 'API и интеграции']
    },
    {
        title: 'Промышленная автоматизация',
        description: 'Программно-аппаратные комплексы для автоматизации производственных процессов',
        icon: '🏭',
        features: ['Сбор данных с оборудования', 'Системы контроля качества', 'Аналитические панели']
    },
    {
        title: 'Машинное обучение',
        description: 'Разработка и внедрение ML-моделей для анализа данных и прогнозирования',
        icon: '🧠',
        features: ['Компьютерное зрение', 'Анализ временных рядов', 'Прогнозное моделирование']
    },
    {
        title: 'Техническая поддержка',
        description: 'Обслуживание и развитие существующих IT-систем',
        icon: '🔧',
        features: ['Мониторинг и исправление ошибок', 'Оптимизация производительности', 'Обновления']
    }
]

export default function ServicesSection() {
    return (
        <section id="services" className="section-spacing">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        <span className="gradient-text">Направления работы</span>
                    </h2>
                    <p className="text-xl text-muted max-w-2xl mx-auto">
                        Специализируемся на сложных проектах, требующих глубоких технических знаний
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group relative"
                        >
                            {/* Фоновая карточка с анимацией */}
                            <div className="
                absolute inset-0 bg-gradient-to-br from-white to-gray-50
                rounded-3xl transform group-hover:scale-105
                transition-all duration-500 shadow-lg
              "></div>

                            {/* Основная карточка */}
                            <div className="
                relative glass-card p-8 rounded-3xl
                border border-white/50 hover-lift
              ">
                                <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform duration-500">
                                    {service.icon}
                                </div>

                                <h3 className="text-2xl font-bold mb-4">
                                    {service.title}
                                </h3>

                                <p className="text-muted mb-6">
                                    {service.description}
                                </p>

                                <ul className="space-y-3">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-center text-sm">
                                            <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3"></div>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Дополнительная информация */}
                <div className="mt-20 p-8 bg-gradient-to-r from-accent/5 to-transparent rounded-3xl border border-accent/10">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <div>
                            <h3 className="text-2xl font-bold mb-2">Основной вид деятельности по ОКВЭД</h3>
                            <p className="text-muted">62.01 - Разработка компьютерного программного обеспечения</p>
                        </div>
                        <div className="mt-4 md:mt-0">
                            <div className="px-6 py-3 bg-accent text-white rounded-full font-semibold">
                                Микропредприятие
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}