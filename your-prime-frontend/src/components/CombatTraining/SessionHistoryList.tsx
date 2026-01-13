import React from 'react';
import { CombatSession } from '../../types';
import { formatDate, formatDuration, formatTime } from '../../utils/dateHelpers';
import { getIntensityBgColor, getIntensityColor } from '../../utils/formatters';

interface SessionHistoryListProps {
    sessions: CombatSession[];
    onSessionClick?: (session: CombatSession) => void;
    loading?: boolean;
}

export function SessionHistoryList({ sessions, onSessionClick, loading = false }: SessionHistoryListProps) {
    if (loading) {
        return (
            <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse bg-white dark:bg-dark-800 rounded-2xl p-5">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gray-200 dark:bg-dark-700" />
                            <div className="flex-1">
                                <div className="h-4 bg-gray-200 dark:bg-dark-700 rounded w-1/3 mb-2" />
                                <div className="h-3 bg-gray-200 dark:bg-dark-700 rounded w-1/4" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    if (sessions.length === 0) {
        return (
            <div className="text-center py-12 bg-white dark:bg-dark-800 rounded-2xl">
                <svg className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                <p className="text-gray-500 dark:text-gray-400">No combat sessions logged yet</p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Start training to see your history</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {sessions.map((session) => (
                <div
                    key={session.id}
                    onClick={() => onSessionClick?.(session)}
                    className={`
            bg-white dark:bg-dark-800 rounded-2xl p-5 shadow-lg
            transition-all duration-200 hover:shadow-xl hover:scale-[1.01]
            ${onSessionClick ? 'cursor-pointer' : ''}
          `}
                >
                    <div className="flex items-center gap-4">
                        {/* Icon */}
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center flex-shrink-0">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                                <h3 className="font-bold text-gray-900 dark:text-white truncate">
                                    {session.title || `${session.type} Session`}
                                </h3>
                                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 dark:bg-dark-700 text-gray-600 dark:text-gray-400">
                                    {session.type}
                                </span>
                            </div>
                            <div className="flex items-center gap-3 mt-1 text-sm text-gray-500 dark:text-gray-400">
                                <span>{formatDate(session.date)}</span>
                                {session.startTime && (
                                    <>
                                        <span>•</span>
                                        <span>{formatTime(session.startTime)}</span>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex items-center gap-4 flex-shrink-0">
                            {/* Duration */}
                            <div className="text-center">
                                <p className="text-lg font-bold text-gray-900 dark:text-white">
                                    {session.durationMinutes}m
                                </p>
                                <p className="text-xs text-gray-500 dark:text-gray-400">Duration</p>
                            </div>

                            {/* Intensity */}
                            <div className={`px-3 py-1 rounded-lg text-sm font-bold text-white ${getIntensityBgColor(session.intensity)}`}>
                                {session.intensity}/10
                            </div>

                            {/* Rounds */}
                            {session.rounds && (
                                <div className="text-center">
                                    <p className="text-lg font-bold text-gray-900 dark:text-white">
                                        {session.rounds}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Rounds</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Notes */}
                    {session.notes && (
                        <p className="mt-3 text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                            {session.notes}
                        </p>
                    )}
                </div>
            ))}
        </div>
    );
}

export default SessionHistoryList;
