import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-secondary text-white">
            <div className="container mx-auto px-6 py-12">

                {/* Секция поддержки фонда */}
                <div className="mb-12 p-6 bg-gradient-to-r from-blue-900/30 to-blue-800/20 rounded-2xl border border-blue-700/30">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                        <div className="flex items-center space-x-4">
                            <div className="relative w-16 h-16 md:w-20 md:h-20 flex-shrink-0">
                                <Image
                                    src="/logos/fond-bortnika-logo.jpg"
                                    alt="Логотип Фонда содействия развитию малых форм предприятий в научно-технической сфере"
                                    fill
                                    className="object-contain"
                                    sizes="(max-width: 768px) 64px, 80px"
                                />
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-semibold mb-2 text-blue-200">
                                    Проект создан при поддержке
                                </h3>
                                <p className="text-sm md:text-base leading-relaxed">
                                    Федерального государственного бюджетного учреждения «Фонд содействия развитию малых форм предприятий в научно-технической сфере» в рамках программы «Студенческий стартап» федерального проекта «Платформа университетского технологического предпринимательства».
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Основная сетка футера */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    <div>
                        <h3 className="text-2xl font-bold mb-4 flex items-center">
                            <div className="w-2 h-6 bg-accent mr-3 rounded"></div>
                            ООО «Микоал»
                        </h3>
                        <p className="text-gray-300 mb-4">
                            Разработка компьютерного программного обеспечения.
                            Специализация на промышленных системах анализа.
                        </p>
                        <div className="flex items-center mt-4">
                            <div className="w-3 h-3 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                            <span className="text-sm">Статус: микропредприятие</span>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Реквизиты</h4>
                        <div className="space-y-2 text-sm text-gray-300">
                            <p><span className="text-gray-400">ОГРН:</span> 1234200014146</p>
                            <p><span className="text-gray-400">ИНН:</span> 4205417667</p>
                            <p><span className="text-gray-400">КПП:</span> 420501001</p>
                            <p><span className="text-gray-400">ОКПО:</span> 88099762</p>
                            <p><span className="text-gray-400">Дата регистрации:</span> 27.10.2023</p>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Адрес</h4>
                        <address className="not-italic text-sm text-gray-300 leading-relaxed">
                            650002, Кемеровская область<br />
                            г. Кемерово<br />
                            б-р Имени Академика Л.С. Барбараша<br />
                            зд. 1, помещ. 206
                        </address>
                        <div className="mt-6">
                            <h4 className="text-lg font-semibold mb-4">Навигация</h4>
                            <nav className="flex flex-wrap gap-4">
                                <Link href="/#services" className="text-gray-300 hover:text-accent transition-colors text-sm">Услуги</Link>
                                <Link href="/#project" className="text-gray-300 hover:text-accent transition-colors text-sm">Проект</Link>
                                <Link href="/#legal" className="text-gray-300 hover:text-accent transition-colors text-sm">Реквизиты</Link>
                            </nav>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-700 pt-8 text-center">
                    <p className="text-gray-400">
                        © {currentYear} ООО «Микоал». Все права защищены.
                    </p>
                    <p className="text-gray-500 text-sm mt-2 max-w-2xl mx-auto">
                        В соответствии с законодательством РФ сайт не обрабатывает персональные данные.
                        Информационный ресурс. Специальный налоговый режим. Реестр МСП.
                    </p>
                </div>
            </div>
        </footer>
    )
}