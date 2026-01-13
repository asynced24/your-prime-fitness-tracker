import React from 'react';
import { DeloadStatus } from '../../types';

interface DeloadAlertProps {
    status?: DeloadStatus;
    onDismiss?: () => void;
}

const defaultStatus: DeloadStatus = {
    triggered: false,
    reason: undefined,
    severity: 'warning',
    recommendation: 'Training load is within acceptable range. Continue as planned.',
    currentRpe: 7.2,
    threshold: 8.5,
    weeksWithoutDeload: 4,
};

export function DeloadAlert({ status = defaultStatus, onDismiss }: DeloadAlertProps) {
    const { triggered, reason, severity, recommendation, currentRpe, threshold, weeksWithoutDeload } = status;

    const severityStyles = {
        warning: {
            bg: 'bg-yellow-50 dark:bg-yellow-900/20',
            border: 'border-yellow-200 dark:border-yellow-800',
            icon: 'text-yellow-500',
            title: 'text-yellow-800 dark:text-yellow-300',
        },
        critical: {
            bg: 'bg-red-50 dark:bg-red-900/20',
            border: 'border-red-200 dark:border-red-800',
            icon: 'text-red-500',
            title: 'text-red-800 dark:text-red-300',
        },
        ok: {
            bg: 'bg-green-50 dark:bg-green-900/20',
            border: 'border-green-200 dark:border-green-800',
            icon: 'text-green-500',
            title: 'text-green-800 dark:text-green-300',
        },
    };

    const currentSeverity = triggered
        ? (severity === 'critical' ? 'critical' : 'warning')
        : 'ok';
    const styles = severityStyles[currentSeverity];

    return (
        <div className={`rounded-2xl p-6 ${styles.bg} border ${styles.border}`}>
            <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`flex-shrink-0 ${styles.icon}`}>
                    {triggered ? (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    ) : (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    )}
                </div>

                {/* Content */}
                <div className="flex-1">
                    <h3 className={`font-semibold ${styles.title}`}>
                        {triggered
                            ? (severity === 'critical' ? 'Deload Required' : 'Deload Recommended')
                            : 'Training Load OK'
                        }
                    </h3>
                    {reason && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                            {reason}
                        </p>
                    )}
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        {recommendation}
                    </p>

                    {/* Stats */}
                    <div className="flex gap-6 mt-4">
                        <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Current RPE</p>
                            <p className={`text-lg font-bold ${currentRpe >= threshold ? 'text-red-500' : 'text-gray-900 dark:text-white'}`}>
                                {currentRpe.toFixed(1)}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Threshold</p>
                            <p className="text-lg font-bold text-gray-900 dark:text-white">{threshold}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">Weeks Training</p>
                            <p className="text-lg font-bold text-gray-900 dark:text-white">{weeksWithoutDeload}</p>
                        </div>
                    </div>
                </div>

                {/* Dismiss Button */}
                {onDismiss && triggered && (
                    <button
                        onClick={onDismiss}
                        className="flex-shrink-0 p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
}

export default DeloadAlert;
