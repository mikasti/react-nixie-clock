import { renderHook, act } from '@testing-library/react';
import useTimer from '../../hooks/useTimer';

describe('useTimer hook', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.runOnlyPendingTimers();
        jest.useRealTimers();
    });

    it('should initialize with default values', () => {
        const { result } = renderHook(() => useTimer());
        expect(result.current.seconds).toBe(0);
        expect(result.current.isRunning).toBe(false);
    });

    it('should initialize with provided initialValue', () => {
        const { result } = renderHook(() => useTimer({ initialValue: 10 }));
        expect(result.current.seconds).toBe(10);
    });

    it('should start and increment time when not a countdown', () => {
        const { result } = renderHook(() => useTimer());

        act(() => {
            result.current.toggle();
        });

        expect(result.current.isRunning).toBe(true);

        act(() => {
            jest.advanceTimersByTime(3000); // 3 seconds
        });

        expect(result.current.seconds).toBe(3);
    });

    it('should stop when toggle is called again', () => {
        const { result } = renderHook(() => useTimer());

        act(() => {
            result.current.toggle(); // Start
        });

        act(() => {
            jest.advanceTimersByTime(2000); // 2 seconds
        });

        act(() => {
            result.current.toggle(); // Stop
        });

        expect(result.current.isRunning).toBe(false);

        act(() => {
            jest.advanceTimersByTime(2000); // Another 2 seconds, shouldn't increment
        });

        expect(result.current.seconds).toBe(2);
    });

    it('should decrement time when configured as countdown', () => {
        const { result } = renderHook(() => useTimer({ initialValue: 5, isCountdown: true }));

        act(() => {
            result.current.toggle();
        });

        act(() => {
            jest.advanceTimersByTime(3000);
        });

        expect(result.current.seconds).toBe(2);
    });

    it('should stop countdown at 0', () => {
        const { result } = renderHook(() => useTimer({ initialValue: 2, isCountdown: true }));

        act(() => {
            result.current.toggle();
        });

        act(() => {
            jest.advanceTimersByTime(3000); // Exceed initial value
        });

        expect(result.current.seconds).toBe(0);
        expect(result.current.isRunning).toBe(false);
    });

    it('should reset value using reset function', () => {
        const { result } = renderHook(() => useTimer({ initialValue: 15 }));

        act(() => {
            result.current.toggle();
        });

        act(() => {
            jest.advanceTimersByTime(5000);
        });

        act(() => {
            result.current.reset();
        });

        expect(result.current.seconds).toBe(15);
        expect(result.current.isRunning).toBe(false);
    });

    it('should manually set time', () => {
        const { result } = renderHook(() => useTimer());

        act(() => {
            result.current.setTime(100);
        });

        expect(result.current.seconds).toBe(100);
    });
});
