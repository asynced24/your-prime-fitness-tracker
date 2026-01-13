import React, { useState, ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

interface MainLayoutProps {
    children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const handleMenuClick = () => {
        setSidebarOpen(true);
    };

    const handleSidebarClose = () => {
        setSidebarOpen(false);
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-950">
            <Sidebar isOpen={sidebarOpen} onClose={handleSidebarClose} />
            <Header onMenuClick={handleMenuClick} />

            <main className="lg:ml-64 pt-16 min-h-screen">
                <div className="p-4 lg:p-6 max-w-7xl mx-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}

export default MainLayout;
