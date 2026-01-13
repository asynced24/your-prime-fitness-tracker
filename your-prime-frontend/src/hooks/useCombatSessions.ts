import { useState, useEffect, useCallback } from 'react';
import { CombatSession, CreateCombatSessionRequest, CombatStats } from '../types';
import { combatService } from '../services/api/combatService';

export function useCombatSessions() {
    const [sessions, setSessions] = useState<CombatSession[]>([]);
    const [stats, setStats] = useState<CombatStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchSessions = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const [sessionsData, statsData] = await Promise.all([
                combatService.getAll(),
                combatService.getStats(),
            ]);
            setSessions(sessionsData);
            setStats(statsData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch combat sessions');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchSessions();
    }, [fetchSessions]);

    const createSession = async (request: CreateCombatSessionRequest): Promise<CombatSession | null> => {
        try {
            const newSession = await combatService.create(request);
            setSessions((prev) => [...prev, newSession]);
            const updatedStats = await combatService.getStats();
            setStats(updatedStats);
            return newSession;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create session');
            return null;
        }
    };

    const updateSession = async (id: number, updates: Partial<CombatSession>): Promise<boolean> => {
        try {
            const updated = await combatService.update(id, updates);
            setSessions((prev) => prev.map((s) => (s.id === id ? updated : s)));
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update session');
            return false;
        }
    };

    const deleteSession = async (id: number): Promise<boolean> => {
        try {
            await combatService.delete(id);
            setSessions((prev) => prev.filter((s) => s.id !== id));
            const updatedStats = await combatService.getStats();
            setStats(updatedStats);
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete session');
            return false;
        }
    };

    const getRecentSessions = (days: number = 7): CombatSession[] => {
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);
        return sessions.filter((s) => new Date(s.date) >= cutoff);
    };

    const getSessionsByType = (type: string): CombatSession[] => {
        return sessions.filter((s) => s.type === type);
    };

    const getTotalMinutesThisWeek = (): number => {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        return sessions
            .filter((s) => new Date(s.date) >= weekAgo)
            .reduce((sum, s) => sum + s.durationMinutes, 0);
    };

    return {
        sessions,
        stats,
        loading,
        error,
        fetchSessions,
        createSession,
        updateSession,
        deleteSession,
        getRecentSessions,
        getSessionsByType,
        getTotalMinutesThisWeek,
    };
}

export default useCombatSessions;
