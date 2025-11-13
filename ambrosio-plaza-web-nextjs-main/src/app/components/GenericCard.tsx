'use client'

import { ReactNode } from "react";
import { DynamicIcon, IconName } from "lucide-react/dynamic"

interface GenericCardProps {
    title: string;
    description: ReactNode;
    iconName: IconName;
    className?: string;
}

const GenericCard: React.FC<GenericCardProps> = ({ title, description, iconName, className }) => {
    return (
        
        <div className={`bg-white backdrop-blur-sm rounded-lg p-6 text-center hover:bg-white/30 transition-colors duration-100 cursor-pointer group ${className || ''}`}>
            <DynamicIcon name={iconName} className="w-12 h-12 text-blue-600 mx-auto mb-4 group-hover:scale-110 group-hover:translate-y-1 group-hover:text-red-300 transition-all duration-100" />
            <h3 className="text-black font-semibold mb-2 group-hover:text-white transition-colors duration-100">{title}</h3>
            <div className="text-black text-sm group-hover:text-white transition-colors duration-100">{description}</div>
        </div>
    );
}

export default GenericCard;