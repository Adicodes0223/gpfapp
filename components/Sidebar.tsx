
import React from 'react';
import { NavLink } from 'react-router-dom';
import { NAV_ITEMS, XIcon } from '../constants';
// Corrected import: Fetched Filters and OpportunityType from types.ts
import { Filters, OpportunityType } from '../types';

interface SidebarProps {
    isSidebarOpen: boolean;
    setIsSidebarOpen: (isOpen: boolean) => void;
    navLinkClasses: (props: { isActive: boolean }) => string;
    filters: Filters;
    setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}

export const Sidebar: React.FC<SidebarProps> = ({ isSidebarOpen, setIsSidebarOpen, navLinkClasses, filters, setFilters }) => {
    
    const handleFilterChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFilters(prevFilters => ({
            ...prevFilters,
            [name]: value,
        }));
    };
    
    const regions = ['Global', 'North America', 'Europe', 'Asia', 'Africa', 'Remote', 'Varies'];
    const types = ['All', ...Object.values(OpportunityType)];

    return (
        <>
            {/* Overlay for mobile */}
            <div 
                className={`fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden transition-opacity ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setIsSidebarOpen(false)}
            ></div>

            <aside className={`fixed lg:relative inset-y-0 left-0 bg-white shadow-xl w-64 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out z-30 flex flex-col`}>
                <div className="flex items-center justify-between p-4 border-b h-[65px]">
                    <h1 className="text-xl font-bold text-gray-800">
                        GPF <span className="text-blue-600">Menu</span>
                    </h1>
                    <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-gray-600">
                        <XIcon />
                    </button>
                </div>
                
                <nav className="flex-1 px-4 py-6 space-y-2">
                    {NAV_ITEMS.map((item) => (
                        <NavLink key={item.name} to={item.path} className={navLinkClasses} onClick={() => setIsSidebarOpen(false)}>
                            {item.icon}
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                 <div className="px-4 py-6 border-t">
                    <h3 className="text-xs uppercase font-semibold text-gray-500 mb-4">Filters</h3>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="region" className="block text-sm font-medium text-gray-700">Region</label>
                            <select 
                                id="region" 
                                name="region" 
                                value={filters.region}
                                onChange={handleFilterChange}
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                            >
                                {regions.map(region => <option key={region} value={region}>{region}</option>)}
                            </select>
                        </div>
                        <div>
                             <label htmlFor="type" className="block text-sm font-medium text-gray-700">Type</label>
                            <select 
                                id="type" 
                                name="type" 
                                value={filters.type}
                                onChange={handleFilterChange}
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
                            >
                                {types.map(type => <option key={type} value={type}>{type}</option>)}
                            </select>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};
