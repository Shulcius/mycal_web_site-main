import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { SITE_URL } from '@/lib/site'

const inter = Inter({
    subsets: ['latin', 'cyrillic'],
    display: 'swap',
    variable: '--font-inter'
})

export const metadata: Metadata = {
    title: {
        default: 'ООО «Микоал» - Разработка программного обеспечения в Кемерово',
        template: '%s | ООО «Микоал»'
    },
    description: 'Разработка программно-аппаратных комплексов для промышленности. Специализация: петрографический анализ углей, компьютерное зрение. Микропредприятие. ОГРН 1234200014146.',
    keywords: [
        'разработка ПО Кемерово',
        'петрографический анализ углей',
        'программно-аппаратный комплекс',
        'компьютерное зрение',
        'машинное обучение',
        'ООО Микоал',
        'анализ коксующихся углей'
    ],
    authors: [{ name: 'ООО «Микоал»' }],
    robots: 'index, follow',
    openGraph: {
        type: 'website',
        locale: 'ru_RU',
        url: SITE_URL,
        title: 'ООО «Микоал» - Разработка промышленного ПО',
        description: 'Программно-аппаратные комплексы для анализа материалов.',
        siteName: 'ООО «Микоал»',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'ООО «Микоал» - Разработка ПО',
        description: 'Программно-аппаратные комплексы для промышленности',
    },
    category: 'technology',
}

const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    'name': 'ООО «Микоал»',
    'legalName': 'ОБЩЕСТВО С ОГРАНИЧЕННОЙ ОТВЕТСТВЕННОСТЬЮ "МИКОАЛ"',
    'url': SITE_URL,
    'logo': `${SITE_URL}/logos/logo.svg`,
    'foundingDate': '2023-10-27',
    'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'б-р Имени Академика Л.С. Барбараша, зд. 1, помещ. 206',
        'addressLocality': 'Кемерово',
        'postalCode': '650002',
        'addressRegion': 'Кемеровская область',
        'addressCountry': 'RU'
    },
    'contactPoint': {
        '@type': 'ContactPoint',
        'contactType': 'customer service'
    }
}

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode
}) {
    return (
        <html lang="ru" className={`${inter.variable}`}>
        <head>
            <link rel="icon" href="/favicon.ico" sizes="any" />
            <link rel="icon" href="/logos/logo.svg" type="image/svg+xml" />
            <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

            <meta name="geo.region" content="RU-KEM" />
            <meta name="geo.placename" content="Кемерово" />
            <meta name="geo.position" content="55.354968;86.087215" />
            <meta name="ICBM" content="55.354968, 86.087215" />

            <meta name="classification" content="Разработка программного обеспечения" />
            <meta name="company" content="ООО «Микоал»" />
        </head>
        <body className="min-h-screen flex flex-col">
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-grow">
            {children}
        </main>
        <Footer />
        </body>
        </html>
    )
}