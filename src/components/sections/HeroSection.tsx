export default function HeroSection() {
    return (
        <section id="about" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
            {/* Фоновые элементы */}
            <div className="absolute inset-0 bg-grid-white bg-[size:50px_50px] opacity-5"></div>
            <div className="absolute top-20 right-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl"></div>

            <div className="container mx-auto px-6 text-center relative z-10">
                {/* Акцентный бейдж */}
                <div className="inline-flex items-center px-4 py-2 bg-accent/10 rounded-full mb-8">
                    <div className="w-2 h-2 bg-accent rounded-full mr-2 animate-pulse"></div>
                    <span className="text-accent font-semibold">IT-разработка с 2023 года</span>
                </div>
                {/* Главный заголовок с анимацией */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
                    <span className="block">ПРОМЫШЛЕННЫЕ</span>
                    <span className="block">
            <span className="gradient-text animate-gradient">IT-РЕШЕНИЯ</span>
          </span>
                    <span className="block">ДЛЯ АНАЛИЗА МАТЕРИАЛОВ</span>
                </h1>

                {/* Подзаголовок */}
                <p className="text-xl md:text-2xl text-muted max-w-3xl mx-auto mb-12 leading-relaxed">
                    Специализируемся на разработке программно-аппаратных комплексов
                    для научных исследований и промышленного контроля качества
                </p>
                {/* Кнопки действий */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a
                        href="/#project"
                        className="group bg-accent text-white font-bold py-4 px-8 rounded-2xl text-lg transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-accent/30 inline-flex items-center justify-center"
                    >
                        <span>Смотреть наш проект</span>
                        <svg className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </a>

                    <a
                        href="/#services"
                        className="group glass-card py-4 px-8 rounded-2xl text-lg font-medium transition-all duration-500 hover:scale-105 inline-flex items-center justify-center"
                    >
                        <span>Наши услуги</span>
                        <svg className="w-5 h-5 ml-2 group-hover:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </a>
                </div>
                {/* клик — к блоку проекта на главной */}
                <a
                    href="/#project"
                    className="mt-20 inline-block animate-bounce text-gray-400 hover:text-accent focus-visible:rounded-full"
                    aria-label="Перейти к проекту"
                >
                    <div className="w-6 h-10 border-2 border-current rounded-full mx-auto flex justify-center">
                        <div className="w-1 h-3 bg-current rounded-full mt-2 opacity-70" />
                    </div>
                </a>
            </div>
        </section>
    )
}