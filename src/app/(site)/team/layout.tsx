import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Команда',
    description:
        'Команда ООО «Микоал»: ML, встраиваемые системы, UI/UX. Опыт внедрения программно-аппаратных комплексов.',
}

export default function TeamLayout({ children }: { children: React.ReactNode }) {
    return children
}
