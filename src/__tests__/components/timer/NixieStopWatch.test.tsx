import React from 'react';
import { render, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import NixieStopWatch from '../../../components/timer/nixieStopWatch/NixieStopWatch';

// We mock the Date globally for fake timers
describe('NixieStopWatch component', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.runOnlyPendingTimers();
        jest.useRealTimers();
        jest.clearAllMocks();
    });

    it('renders correctly with initial state', () => {
        const { getByText, getAllByText } = render(<NixieStopWatch />);
        const zeros = getAllByText('0');
        expect(zeros).toHaveLength(6);
        expect(getByText('Start stopwatch')).toBeInTheDocument();
        expect(getByText('Clear stopwatch')).toBeInTheDocument();
    });

    it('starts and stops the timer on button click', () => {
        const { getByText, getAllByText } = render(<NixieStopWatch />);

        const startButton = getByText('Start stopwatch');
        fireEvent.click(startButton);

        // It should change to "Stop stopwatch"
        expect(getByText('Stop stopwatch')).toBeInTheDocument();

        // Advance timers by 2 seconds
        act(() => {
            jest.advanceTimersByTime(2000);
        });

        // The clock should read at least "2"
        expect(getAllByText('2')).toHaveLength(1); // the 00:00:02

        // Stop the stopwatch
        fireEvent.click(getByText('Stop stopwatch'));
        expect(getByText('Start stopwatch')).toBeInTheDocument();

        // Time shouldn't go up anymore
        act(() => {
            jest.advanceTimersByTime(2000);
        });
        expect(getAllByText('2')).toHaveLength(1);
    });

    it('clears the stopwatch on clear button click', () => {
        const { getByText, getAllByText } = render(<NixieStopWatch />);

        const startButton = getByText('Start stopwatch');
        fireEvent.click(startButton);

        act(() => {
            jest.advanceTimersByTime(5000); // 5 sec
        });

        const clearButton = getByText('Clear stopwatch');
        fireEvent.click(clearButton);

        // Should be fully back to 0
        const zeros = getAllByText('0');
        expect(zeros).toHaveLength(6);

        // Timer should be stopped
        expect(getByText('Start stopwatch')).toBeInTheDocument();
    });
});
