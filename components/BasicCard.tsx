
import { twMerge } from 'tailwind-merge';

const BasicCard = ({children, className, cardTitle}: {
    children: React.ReactNode;
    cardTitle?: string | undefined;
    className?: string | undefined}) => {
    const baseStyle = "bg-white shadow-lg rounded-lg p-6 border border-slate-200"
    return (
        <div className={twMerge(baseStyle, className)}>
            {cardTitle && <h2 className="text-xl font-semibold text-gray-800">{cardTitle}</h2>}
            <div className="text-gray-600 mt-2">
                {children}
            </div>
        </div>
    )
}

export {BasicCard}