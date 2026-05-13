'use client';

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false)

    const navItems = [
        { name: 'Главная', href: '/' },
        { name: 'Портфолио', href: '/portfolio' },
        { name: 'Технологии', href: '/technologies' },
        { name: 'Команда', href: '/team' },
        { name: 'Услуги', href: '/#services' },
        { name: 'О компании', href: '/#about' },
        { name: 'Реквизиты', href: '/#legal' },
    ];

    return (
        <header className="fixed top-0 w-full bg-white/95 backdrop-blur-lg z-50 border-b border-gray-100 shadow-sm">
            <nav className="container mx-auto px-4 sm:px-6 py-3">
                <div className="flex items-center justify-between">
                    <Link href="/" className="flex items-center space-x-3 group" onClick={() => setMenuOpen(false)}>
                        <div className="relative w-10 h-10">
                            <Image
                                src="/logos/logo.svg"
                                alt="Логотип ООО Микоал - разработка программного обеспечения"
                                width={40}
                                height={40}
                                className="object-contain group-hover:scale-105 transition-transform duration-300"
                                priority
                            />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg font-bold tracking-tight">ООО «Микоал»</span>
                            <span className="text-xs text-muted hidden sm:block">Разработка ПО</span>
                        </div>
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-primary hover:text-accent transition-colors duration-300 font-medium text-sm lg:text-base relative group"
                            >
                                {item.name}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300"></span>
                            </Link>
                        ))}
                    </div>

                    <div className="md:hidden">
                        <button
                            type="button"
                            onClick={() => setMenuOpen((o) => !o)}
                            className="p-2 rounded-lg hover:bg-gray-100 text-primary"
                            aria-expanded={menuOpen}
                            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
                        >
                            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {menuOpen && (
                    <div className="md:hidden border-t border-gray-100 py-4 flex flex-col gap-1">
                        {navItems.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                onClick={() => setMenuOpen(false)}
                                className="py-3 px-2 text-primary hover:text-accent hover:bg-gray-50 rounded-lg font-medium"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </div>
                )}
            </nav>
        </header>
    )
}