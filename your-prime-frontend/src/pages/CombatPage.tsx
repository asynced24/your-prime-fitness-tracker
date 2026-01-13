import React, { useState } from 'react';
import { CombatSessionForm } from '../components/CombatTraining/CombatSessionForm';
import { SessionHistoryList } from '../components/CombatTraining/SessionHistoryList';
import { Modal } from '../components/Common/Modal';
import { Button } from '../components/Common/Button';
import { useCombatSessions } from '../hooks/useCombatSessions';
import { CreateCombatSessionRequest } from '../types';
import { formatDuration } from '../utils/dateHelpers';

export function CombatPage() {
    const { sessions, stats, loading, createSession } = useCombatSessions();
    const [showForm, setShowForm] = useState(false);

    const handleCreateSession = async (request: CreateCombatSessionRequest) => {
        await createSession(request);
        setShowForm(false);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Combat Training</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Track your martial arts and combat sessions
                    </p>
                </div>
                <Button onClick={() => setShowForm(true)}>
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Log Session
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    icon="🥊"
                    value={stats?.totalSessions?.toString() || "0"}
                    label="Total Sessions"
                    color="from-accent-500 to-accent-600"
                />
                <StatCard
                    icon="⏱️"
                    value={`${stats?.totalMinutes || 0}m`}
                    label="Total Time"
                    color="from-primary-500 to-primary-600"
                />
                <StatCard
                    icon="🔥"
                    value={stats?.avgIntensity?.toFixed(1) || "0"}
                    label="Avg Intensity"
                    color="from-orange-500 to-orange-600"
                />
                <StatCard
                    icon="🔥"
                    value={stats?.totalCalories?.toLocaleString() || "0"}
                    label="Calories Burned"
                    color="from-red-500 to-red-600"
                />
            </div>

            {/* Training Types Breakdown */}
            <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Training Breakdown</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {getTrainingBreakdown(sessions).map((item) => (
                        <div key={item.type} className="text-center p-4 rounded-xl bg-gray-50 dark:bg-dark-700">
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{item.count}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">{item.type}</p>
                            <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{item.minutes}min</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Session History */}
            <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Session History</h3>
                <SessionHistoryList sessions={sessions} loading={loading} />
            </div>

            {/* New Session Modal */}
            <Modal isOpen={showForm} onClose={() => setShowForm(false)} title="Log Combat Session" size="lg">
                <CombatSessionForm onSubmit={handleCreateSession} onCancel={() => setShowForm(false)} />
            </Modal>
        </div>
    );
}

interface StatCardProps {
    icon: string;
    value: string;
    label: string;
    color: string;
}

function StatCard({ icon, value, label, color }: StatCardProps) {
    return (
        <div className={`bg-gradient-to-br ${color} rounded-2xl p-5 text-white shadow-lg`}>
            <span className="text-2xl">{icon}</span>
            <p className="text-3xl font-bold mt-2">{value}</p>
            <p className="text-sm opacity-90">{label}</p>
        </div>
    );
}

function getTrainingBreakdown(sessions: { type: string; durationMinutes: number }[]) {
    const breakdown: Record<string, { count: number; minutes: number }> = {};

    sessions.forEach((session) => {
        if (!breakdown[session.type]) {
            breakdown[session.type] = { count: 0, minutes: 0 };
        }
        breakdown[session.type].count++;
        breakdown[session.type].minutes += session.durationMinutes;
    });

    return Object.entries(breakdown).map(([type, data]) => ({
        type,
        count: data.count,
        minutes: data.minutes,
    }));
}

export default CombatPage;
