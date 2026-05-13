interface TechBadgeProps {
    name: string;
    category: 'hardware' | 'software' | 'ai' | 'ml';
}

const categoryConfig = {
    hardware: {
        color: 'bg-blue-100 text-blue-800 border-blue-200',
        icon: '🖥️',
        label: 'Оборудование'
    },
    software: {
        color: 'bg-green-100 text-green-800 border-green-200',
        icon: '💻',
        label: 'Программы'
    },
    ai: {
        color: 'bg-purple-100 text-purple-800 border-purple-200',
        icon: '🤖',
        label: 'ИИ'
    },
    ml: {
        color: 'bg-pink-100 text-pink-800 border-pink-200',
        icon: '🧠',
        label: 'ML'
    },
};

export default function TechBadge({ name, category }: TechBadgeProps) {
    const config = categoryConfig[category];

    return (
        <div className={`
      inline-flex items-center px-4 py-2.5 rounded-xl border-2
      ${config.color} transition-all duration-300 hover:scale-105
      hover:shadow-md group
    `}>
            <span className="mr-2 text-lg">{config.icon}</span>
            <div className="text-left">
                <div className="font-semibold">{name}</div>
                <div className="text-xs opacity-75">{config.label}</div>
            </div>
        </div>
    );
}