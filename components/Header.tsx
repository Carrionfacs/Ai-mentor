import React from 'react';

interface HeaderProps {
    title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
    return (
        <header className="bg-white dark:bg-gray-800 p-4 md:px-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between flex-shrink-0">
            <div>
                <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{title}</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">Good morning, Howl!</p>
            </div>
            <div className="flex items-center space-x-4">
                 <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                </button>
                 <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700">
                    <img className="h-8 w-8 rounded-full object-cover" src="https://via.placeholder.com/150" alt="User profile" />
                </button>
            </div>
        </header>
    );
}

export default Header;