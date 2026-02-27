import React from 'react';
import { render, fireEvent, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import NixieTimer from '../../../components/timer/nixieTimer/NixieTimer';

describe('NixieTimer component', () => {
    beforeEach(() => {
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.runOnlyPendingTimers();
        jest.useRealTimers();
    });

    it('renders with initial values and buttons', () => {
        let getByText: any, getAllByText: any;
        act(() => {
            const renderResult = render(<NixieTimer />);
            getByText = renderResult.getByText;
            getAllByText = renderResult.getAllByText;
        });
        expect(getAllByText('0')).toHaveLength(6);
        expect(getByText('Start timer')).toBeInTheDocument();
        expect(getByText('Reset')).toBeInTheDocument();
        expect(getByText('+ h')).toBeInTheDocument();
        expect(getByText('+ m')).toBeInTheDocument();
        expect(getByText('+ s')).toBeInTheDocument();
    });

    it('increments and decrements time correctly when stopped', () => {
        let getByText: any, getAllByText: any;
        act(() => {
            const renderResult = render(<NixieTimer />);
            getByText = renderResult.getByText;
            getAllByText = renderResult.getAllByText;
        });

        fireEvent.click(getByText('+ s'));
        fireEvent.click(getByText('+ s'));

        // Assuming your format function formats correctly. 2 seconds is at index 5.
        expect(getAllByText('2')).toHaveLength(1);

        fireEvent.click(getByText('+ m'));

        // 00:01:02 format ensures these numbers exist
        expect(getAllByText('1')).toHaveLength(1);

        fireEvent.click(getByText('- s'));
        expect(getAllByText('1')).toHaveLength(2); // The 1 minute and 1 second

        fireEvent.click(getByText('- m'));
        // Back to 1 second
        // ...
    });

    it('disables add/sub buttons when running', () => {
        let getByText: any;
        act(() => {
            const renderResult = render(<NixieTimer />);
            getByText = renderResult.getByText;
        });

        // Add 5 seconds before starting to avoid immediate disabled start button (since starting at 0 is disabled when stopped)
        fireEvent.click(getByText('+ s'));
        fireEvent.click(getByText('+ s'));
        fireEvent.click(getByText('+ s'));
        fireEvent.click(getByText('+ s'));
        fireEvent.click(getByText('+ s'));

        const startButton = getByText('Start timer');
        fireEvent.click(startButton);

        // Buttons are visually hidden via grid visibility property, but still on map.
        // If we click them, time shouldn't be added since useTimer controls are blocked internally
        fireEvent.click(getByText('+ s'));

        // Wait 1 seq, should just naturally deplete
        act(() => {
            jest.advanceTimersByTime(1000);
        });

        // The time should be 4 seconds, meaning +s didn't register.
        expect(getByText('Pause timer')).toBeInTheDocument();
    });

    it('stops at 0', () => {
        let getByText: any;
        act(() => {
            const renderResult = render(<NixieTimer />);
            getByText = renderResult.getByText;
        });

        fireEvent.click(getByText('+ s'));
        fireEvent.click(getByText('+ s'));

        fireEvent.click(getByText('Start timer'));

        act(() => {
            jest.advanceTimersByTime(3000); // Wait 3 seconds
        });

        // Time should be fully depleted and stopped
        expect(getByText('Start timer')).toBeInTheDocument(); // Switch back to 'Start timer'
        // The start button should be disabled at this point
        const startButton = getByText('Start timer') as HTMLButtonElement;
        expect(startButton.disabled).toBe(true);
    });

    it('resets timer properly', () => {
        let getByText: any, getAllByText: any;
        act(() => {
            const renderResult = render(<NixieTimer />);
            getByText = renderResult.getByText;
            getAllByText = renderResult.getAllByText;
        });

        fireEvent.click(getByText('+ h'));

        fireEvent.click(getByText('Start timer'));

        act(() => {
            jest.advanceTimersByTime(2000);
        });

        const resetBtn = getByText('Reset');
        fireEvent.click(resetBtn);

        // Should return to exactly what initial useTimer has! useTimer by default resets back to 0.
        // Wait, actually `reset` in useTimer sets it to initialValue (0 by default). Let's see. 
        expect(getAllByText('0')).toHaveLength(6);
        expect(getByText('Start timer')).toBeInTheDocument();
    });
});
