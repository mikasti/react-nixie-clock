import { useCallback, useEffect, useState } from "react";

interface UseTimerOptions {
    initialValue?: number;
    isCountdown?: boolean;
}

const useTimer = ({ initialValue = 0, isCountdown = false }: UseTimerOptions = {}) => {
    const [seconds, setSeconds] = useState<number>(initialValue);
    const [isRunning, setIsRunning] = useState<boolean>(false);

    useEffect(() => {
        let intervalId: ReturnType<typeof setInterval> | null = null;

        if (isRunning) {
            intervalId = setInterval(() => {
                setSeconds(prev => {
                    if (isCountdown) {
                        if (prev <= 1) {
                            setIsRunning(false);
                            if (intervalId) clearInterval(intervalId);
                            return 0;
                        }
                        return prev - 1;
                    }
                    return prev + 1;
                });
            }, 1000);
        }

        return () => {
            if (intervalId !== null) clearInterval(intervalId);
        };
    }, [isRunning, isCountdown]);

    const toggle = useCallback(() => setIsRunning(prev => !prev), []);

    const reset = useCallback(() => {
        setIsRunning(false);
        setSeconds(initialValue);
    }, [initialValue]);

    const setTime = useCallback((newTime: number) => {
        setSeconds(newTime);
    }, []);

    return { seconds, isRunning, toggle, reset, setTime };
};

export default useTimer;