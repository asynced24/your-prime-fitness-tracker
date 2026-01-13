import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { MainLayout } from './components/Layout/MainLayout';
import { ErrorBoundary } from './components/Common/ErrorBoundary';
import { HomePage } from './pages/HomePage';
import { DailyPage } from './pages/DailyPage';
import { WeeklySummaryPage } from './pages/WeeklySummaryPage';
import { ProgressionPage } from './pages/ProgressionPage';
import { CombatPage } from './pages/CombatPage';
import { SettingsPage } from './pages/SettingsPage';
import { ROUTES } from './utils/constants';

function App() {
    return (
        <ErrorBoundary>
            <ThemeProvider>
                <AuthProvider>
                    <BrowserRouter>
                        <MainLayout>
                            <Routes>
                                <Route path={ROUTES.HOME} element={<HomePage />} />
                                <Route path={ROUTES.DAILY} element={<DailyPage />} />
                                <Route path={ROUTES.WEEKLY} element={<WeeklySummaryPage />} />
                                <Route path={ROUTES.PROGRESSION} element={<ProgressionPage />} />
                                <Route path={ROUTES.COMBAT} element={<CombatPage />} />
                                <Route path={ROUTES.SETTINGS} element={<SettingsPage />} />
                            </Routes>
                        </MainLayout>
                    </BrowserRouter>
                </AuthProvider>
            </ThemeProvider>
        </ErrorBoundary>
    );
}

export default App;
