
import React from 'react';
import { Link } from 'react-router-dom';
import { SearchIcon, MenuIcon } from '../constants';
import { useAuth } from '../contexts/AuthContext';

interface HeaderProps {
    setIsSidebarOpen: (isOpen: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({ setIsSidebarOpen }) => {
    const { user } = useAuth();

    return (
        <header className="bg-white shadow-sm sticky top-0 z-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center">
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="lg:hidden mr-4 text-gray-500 hover:text-gray-700"
                        >
                            <MenuIcon />
                        </button>
                        <Link to="/" className="flex-shrink-0">
                            <h1 className="text-2xl font-bold text-blue-600">
                                GPF
                            </h1>
                        </Link>
                    </div>
                    <div className="hidden lg:flex flex-1 max-w-lg ml-8">
                        <div className="relative w-full">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <SearchIcon />
                            </div>
                            <input
                                type="text"
                                placeholder="Search for opportunities..."
                                className="block w-full bg-gray-100 border border-transparent rounded-md py-2 pl-10 pr-3 text-sm placeholder-gray-500 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>
                    </div>
                    <div className="flex items-center">
                        {user ? (
                            <div className="relative ml-4">
                               <Link to="/profile" className="flex items-center">
                                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-lg">
                                        {user.name.charAt(0).toUpperCase()}
                                    </div>
                                    <span className="hidden md:inline ml-3 font-medium text-gray-700">{user.name}</span>
                               </Link>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-2 ml-4">
                                <Link to="/login" className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-blue-600">
                                    Log In
                                </Link>
                                <Link to="/signup" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};