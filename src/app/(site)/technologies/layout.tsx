import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Технологии',
    description:
        'Стек ООО «Микоал»: машинное зрение, Next.js, встраиваемые системы и инструменты разработки.',
}

export default function TechnologiesLayout({ children }: { children: React.ReactNode }) {
    return children
}
