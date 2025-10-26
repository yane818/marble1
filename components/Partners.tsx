import React from 'react';
import { PartnerIcon1, PartnerIcon2, PartnerIcon3 } from './Icons';

const Partners: React.FC = () => {
    // FIX: Removed the redundant `key` prop from the icon components.
    // The `key` was causing a TypeScript error as it's not defined in the component's props.
    // The wrapping `div` in the map below already has a key.
    const icons = [
        <PartnerIcon1 className="h-10 w-auto" />,
        <PartnerIcon2 className="h-10 w-auto" />,
        <PartnerIcon3 className="h-10 w-auto" />,
        <PartnerIcon1 className="h-10 w-auto" />,
        <PartnerIcon2 className="h-10 w-auto" />,
        <PartnerIcon3 className="h-10 w-auto" />,
    ];
    return (
        <section className="py-16 bg-stone-50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
                   {icons.map((Icon, index) => (
                       <div key={index} className="text-gray-400 hover:text-gray-700 transition-colors duration-300">
                           {Icon}
                       </div>
                   ))}
                </div>
            </div>
        </section>
    )
}

export default Partners;