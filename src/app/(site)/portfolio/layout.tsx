import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: 'Портфолио',
    description:
        'Завершённые проекты ООО «Микоал»: промышленная автоматизация, компьютерное зрение, веб и встраиваемые системы.',
}

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
    return children
}
