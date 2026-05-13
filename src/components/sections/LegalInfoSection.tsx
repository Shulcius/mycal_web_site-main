export default function LegalInfoSection() {
    return (
        <section id="legal" className="section-spacing bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold mb-4">Юридическая информация</h2>
                    <p className="text-muted">
                        Полные реквизиты и регистрационные данные ООО «Микоал»
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Основные реквизиты */}
                    <div className="glass-card p-8 rounded-3xl lg:col-span-2">
                        <h3 className="text-2xl font-bold mb-6">Реквизиты компании</h3>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <div className="text-sm text-muted mb-1">Полное наименование</div>
                                    <div className="font-semibold">
                                        ОБЩЕСТВО С ОГРАНИЧЕННОЙ ОТВЕТСТВЕННОСТЬЮ "МИКОАЛ"
                                    </div>
                                </div>

                                <div>
                                    <div className="text-sm text-muted mb-1">Сокращенное наименование</div>
                                    <div className="font-semibold">ООО "Микоал"</div>
                                </div>

                                <div>
                                    <div className="text-sm text-muted mb-1">Руководитель</div>
                                    <div className="font-semibold">Директор Шуликов Константин Станиславович</div>
                                </div>

                                <div>
                                    <div className="text-sm text-muted mb-1">Дата регистрации</div>
                                    <div className="font-semibold">27 октября 2023 г.</div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <div className="text-sm text-muted mb-1">Уставный капитал</div>
                                    <div className="font-semibold">10 000 руб.</div>
                                </div>

                                <div>
                                    <div className="text-sm text-muted mb-1">Основной ОКВЭД</div>
                                    <div className="font-semibold">62.01 - Разработка компьютерного программного обеспечения</div>
                                </div>

                                <div>
                                    <div className="text-sm text-muted mb-1">Налоговый орган</div>
                                    <div className="font-semibold">
                                        Межрайонная инспекция ФНС России №15 по Кемеровской области
                                    </div>
                                </div>

                                <div>
                                    <div className="text-sm text-muted mb-1">Статус в реестре МСП</div>
                                    <div className="font-semibold">Микропредприятие (с 10 июля 2025 г.)</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Коды статистики */}
                    <div className="glass-card p-8 rounded-3xl">
                        <h3 className="text-2xl font-bold mb-6">Коды статистики</h3>

                        <div className="space-y-4">
                            <div>
                                <div className="text-sm text-muted mb-1">ОКПО</div>
                                <div className="font-semibold">88099762</div>
                            </div>

                            <div>
                                <div className="text-sm text-muted mb-1">ОКАТО</div>
                                <div className="font-semibold">32401367000</div>
                            </div>

                            <div>
                                <div className="text-sm text-muted mb-1">ОКТМО</div>
                                <div className="font-semibold">32701000001</div>
                            </div>

                            <div>
                                <div className="text-sm text-muted mb-1">ОКФС</div>
                                <div className="font-semibold">16 (Частная собственность)</div>
                            </div>

                            <div>
                                <div className="text-sm text-muted mb-1">ОКОГУ</div>
                                <div className="font-semibold">4210014</div>
                            </div>

                            <div>
                                <div className="text-sm text-muted mb-1">ОКОПФ</div>
                                <div className="font-semibold">12300</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Предупреждение о соответствии законодательству */}
                <div className="mt-8 p-6 bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl border border-red-100">
                    <div className="flex items-start">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                            <span className="text-red-600 font-bold">!</span>
                        </div>
                        <div>
                            <p className="text-gray-700">
                                Данный сайт является исключительно информационным ресурсом. В соответствии
                                с Федеральным законом №152-ФЗ "О персональных данных", на сайте не
                                осуществляется сбор, хранение или обработка персональных данных посетителей.
                                Сайт не содержит контактных форм, не использует cookies для отслеживания
                                пользователей и не требует регистрации.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Адрес компании */}
                <div className="mt-8 glass-card p-8 rounded-3xl">
                    <h3 className="text-2xl font-bold mb-6">Юридический адрес</h3>
                    <div className="flex flex-col md:flex-row items-start justify-between">
                        <div className="md:w-2/3">
                            <address className="not-italic text-lg leading-relaxed">
                                650002, Кемеровская область, г. Кемерово,<br />
                                бульвар Имени Академика Л.С. Барбараша,<br />
                                зд. 1, помещ. 206
                            </address>
                            <div className="mt-6">
                                <div className="text-sm text-muted mb-1">Телефон</div>
                                <div className="font-semibold">Не указан в соответствии с политикой конфиденциальности</div>
                            </div>
                            <div className="mt-4">
                                <div className="text-sm text-muted mb-1">Email</div>
                                <div className="font-semibold">Не указан в соответствии с политикой конфиденциальности</div>
                            </div>
                        </div>
                        <div className="mt-6 md:mt-0 md:w-1/3">
                            <div className="bg-gray-100 rounded-xl p-6 text-center">
                                <div className="text-4xl mb-3">📍</div>
                                <div className="font-semibold">Кемеровская область</div>
                                <div className="text-sm text-muted mt-2">Местонахождение компании</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}