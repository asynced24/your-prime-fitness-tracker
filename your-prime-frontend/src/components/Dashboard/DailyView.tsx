import React from 'react';
import { formatDate, formatTime, getDayOfWeek } from '../../utils/dateHelpers';
import { ScheduleItem } from '../../types';

interface DailyViewProps {
    date?: Date;
    schedule?: ScheduleItem[];
    onWorkoutClick?: (id: number) => void;
}

const mockSchedule: ScheduleItem[] = [
    { id: 1, type: 'workout', name: 'Push Day', startTime: '09:00', completed: false, description: 'Chest, Shoulders, Triceps' },
    { id: 2, type: 'combat', name: 'Boxing Session', startTime: '18:00', completed: false, description: 'Bag work and mitt drills' },
];

export function DailyView({ date = new Date(), schedule = mockSchedule, onWorkoutClick }: DailyViewProps) {
    const dayOfWeek = getDayOfWeek(date);
    const formattedDate = formatDate(date);

    return (
        <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{dayOfWeek}</h2>
                    <p className="text-gray-500 dark:text-gray-400">{formattedDate}</p>
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full font-medium">
                        {schedule.filter(s => !s.completed).length} remaining
                    </span>
                </div>
            </div>

            <div className="space-y-4">
                {schedule.length === 0 ? (
                    <div className="text-center py-8 text-gray-500 dark:text-gray-400">
                        <svg className="w-12 h-12 mx-auto mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p>No activities scheduled for today</p>
                    </div>
                ) : (
                    schedule.map((item) => (
                        <div
                            key={item.id}
                            onClick={() => onWorkoutClick?.(item.id)}
                            className={`
                flex items-center gap-4 p-4 rounded-xl cursor-pointer
                transition-all duration-200 hover:scale-[1.02]
                ${item.completed
                                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                                    : 'bg-gray-50 dark:bg-dark-700 hover:bg-gray-100 dark:hover:bg-dark-600'
                                }
              `}
                        >
                            {/* Icon */}
                            <div className={`
                w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0
                ${item.type === 'workout'
                                    ? 'bg-gradient-to-br from-primary-500 to-primary-600'
                                    : 'bg-gradient-to-br from-accent-500 to-accent-600'
                                }
              `}>
                                {item.type === 'workout' ? (
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                                    </svg>
                                ) : (
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                    </svg>
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <h3 className={`font-semibold ${item.completed ? 'text-green-700 dark:text-green-400 line-through' : 'text-gray-900 dark:text-white'}`}>
                                    {item.name}
                                </h3>
                                {item.description && (
                                    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{item.description}</p>
                                )}
                            </div>

                            {/* Time */}
                            {item.startTime && (
                                <div className="text-right flex-shrink-0">
                                    <p className="font-medium text-gray-900 dark:text-white">{formatTime(item.startTime)}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{item.type}</p>
                                </div>
                            )}

                            {/* Status */}
                            {item.completed && (
                                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default DailyView;
