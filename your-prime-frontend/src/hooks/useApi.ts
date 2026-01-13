import { useState, useCallback } from 'react';
import { ApiError } from '../services/api/client';

interface UseApiState<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
}

interface UseApiReturn<T> extends UseApiState<T> {
    execute: (...args: unknown[]) => Promise<T | null>;
    reset: () => void;
    setData: (data: T | null) => void;
}

export function useApi<T>(
    apiFunc: (...args: unknown[]) => Promise<T>,
    immediate: boolean = false
): UseApiReturn<T> {
    const [state, setState] = useState<UseApiState<T>>({
        data: null,
        loading: immediate,
        error: null,
    });

    const execute = useCallback(
        async (...args: unknown[]): Promise<T | null> => {
            try {
                setState((prev) => ({ ...prev, loading: true, error: null }));
                const result = await apiFunc(...args);
                setState({ data: result, loading: false, error: null });
                return result;
            } catch (err) {
                const message =
                    err instanceof ApiError
                        ? err.message
                        : err instanceof Error
                            ? err.message
                            : 'An unexpected error occurred';
                setState((prev) => ({ ...prev, loading: false, error: message }));
                return null;
            }
        },
        [apiFunc]
    );

    const reset = useCallback(() => {
        setState({ data: null, loading: false, error: null });
    }, []);

    const setData = useCallback((data: T | null) => {
        setState((prev) => ({ ...prev, data }));
    }, []);

    return {
        ...state,
        execute,
        reset,
        setData,
    };
}

export function useApiQuery<T>(
    apiFunc: () => Promise<T>,
    deps: unknown[] = []
): UseApiState<T> & { refetch: () => Promise<void> } {
    const [state, setState] = useState<UseApiState<T>>({
        data: null,
        loading: true,
        error: null,
    });

    const fetchData = useCallback(async () => {
        try {
            setState((prev) => ({ ...prev, loading: true, error: null }));
            const result = await apiFunc();
            setState({ data: result, loading: false, error: null });
        } catch (err) {
            const message =
                err instanceof Error ? err.message : 'An unexpected error occurred';
            setState((prev) => ({ ...prev, loading: false, error: message }));
        }
    }, [apiFunc, ...deps]);

    const refetch = useCallback(async () => {
        await fetchData();
    }, [fetchData]);

    return {
        ...state,
        refetch,
    };
}

export default useApi;
