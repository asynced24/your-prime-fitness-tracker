import React, { useState } from 'react';
import { CreateCombatSessionRequest, CombatType, COMBAT_TYPES } from '../../types';
import { IntensityScale } from './IntensityScale';
import { Button } from '../Common/Button';
import { getToday } from '../../utils/dateHelpers';

interface CombatSessionFormProps {
    onSubmit: (session: CreateCombatSessionRequest) => void;
    onCancel?: () => void;
    initialData?: Partial<CreateCombatSessionRequest>;
}

export function CombatSessionForm({ onSubmit, onCancel, initialData }: CombatSessionFormProps) {
    const [type, setType] = useState<CombatType>(initialData?.type || 'Boxing');
    const [title, setTitle] = useState(initialData?.title || '');
    const [date, setDate] = useState(initialData?.date || getToday());
    const [durationMinutes, setDurationMinutes] = useState(initialData?.durationMinutes || 45);
    const [intensity, setIntensity] = useState(initialData?.intensity || 7);
    const [rounds, setRounds] = useState<number | undefined>(initialData?.rounds);
    const [notes, setNotes] = useState(initialData?.notes || '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit({
            type,
            title: title || undefined,
            date,
            durationMinutes,
            intensity,
            rounds,
            notes: notes || undefined,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            {/* Type Selection */}
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Training Type
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {COMBAT_TYPES.map((t) => (
                        <button
                            key={t}
                            type="button"
                            onClick={() => setType(t)}
                            className={`
                px-4 py-3 rounded-xl font-medium transition-all duration-200
                ${type === t
                                    ? 'bg-gradient-to-br from-accent-500 to-accent-600 text-white shadow-lg'
                                    : 'bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-600'
                                }
              `}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            {/* Title */}
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Session Title (optional)
                </label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder={`${type} Session`}
                    className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-dark-700 border-0 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                />
            </div>

            {/* Date */}
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Date
                </label>
                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-dark-700 border-0 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                />
            </div>

            {/* Duration */}
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Duration (minutes)
                </label>
                <div className="flex gap-2">
                    {[30, 45, 60, 75, 90].map((d) => (
                        <button
                            key={d}
                            type="button"
                            onClick={() => setDurationMinutes(d)}
                            className={`
                flex-1 px-3 py-2 rounded-xl font-medium transition-colors
                ${durationMinutes === d
                                    ? 'bg-primary-500 text-white'
                                    : 'bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-600'
                                }
              `}
                        >
                            {d}m
                        </button>
                    ))}
                </div>
                <input
                    type="number"
                    value={durationMinutes}
                    onChange={(e) => setDurationMinutes(parseInt(e.target.value) || 0)}
                    min="1"
                    max="240"
                    className="w-full mt-2 px-4 py-3 rounded-xl bg-gray-100 dark:bg-dark-700 border-0 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                />
            </div>

            {/* Intensity */}
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                    Intensity
                </label>
                <IntensityScale value={intensity} onChange={setIntensity} />
            </div>

            {/* Rounds */}
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Rounds (optional)
                </label>
                <input
                    type="number"
                    value={rounds || ''}
                    onChange={(e) => setRounds(e.target.value ? parseInt(e.target.value) : undefined)}
                    placeholder="Number of rounds"
                    min="1"
                    max="20"
                    className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-dark-700 border-0 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                />
            </div>

            {/* Notes */}
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Notes (optional)
                </label>
                <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Techniques practiced, sparring partners, etc."
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-dark-700 border-0 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 resize-none"
                />
            </div>

            {/* Actions */}
            <div className="flex gap-4">
                {onCancel && (
                    <Button type="button" variant="ghost" onClick={onCancel} fullWidth>
                        Cancel
                    </Button>
                )}
                <Button type="submit" fullWidth>
                    Log Session
                </Button>
            </div>
        </form>
    );
}

export default CombatSessionForm;
