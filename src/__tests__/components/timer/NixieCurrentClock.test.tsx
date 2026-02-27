import React from 'react';
import { render, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import NixieCurrentClock from '../../../components/timer/nixieCurrentClock/NixieCurrentClock';

describe('NixieCurrentClock component', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        // Mock the system date
        jest.setSystemTime(new Date(2026, 1, 27, 20, 15, 30)); // 20:15:30
    });

    afterEach(() => {
        jest.runOnlyPendingTimers();
        jest.useRealTimers();
    });

    it('displays the current time on mount', () => {
        let getByText: any, getAllByText: any;
        act(() => {
            const renderResult = render(<NixieCurrentClock />);
            getByText = renderResult.getByText;
            getAllByText = renderResult.getAllByText;
        });

        // At 20:15:30 -> 20 hours is 20, 15 minutes is 15, 30 seconds is 30
        // Expected string parts: 2, 0, 1, 5, 3, 0

        // Check if digits are present
        expect(getByText('2')).toBeInTheDocument();
        // and another '0' (from 20 and 30) - so 2 '0's total
        expect(getAllByText('0')).toHaveLength(2);
        expect(getByText('1')).toBeInTheDocument();
        expect(getByText('5')).toBeInTheDocument();
        expect(getByText('3')).toBeInTheDocument();
        // and another '0' (from 20 and 30) - so 2 '0's total
        expect(getAllByText('0')).toHaveLength(2);
    });

    it('updates time automatically every second', () => {
        let getAllByText: any;
        act(() => {
            const renderResult = render(<NixieCurrentClock />);
            getAllByText = renderResult.getAllByText;
        });

        // Advance 1 second -> 20:15:31
        act(() => {
            jest.advanceTimersByTime(1000);
        });

        // The '31' part means we should have a '1' and a '3'. 
        // Our '0' count goes down to 1 (only from '20').
        expect(getAllByText('0')).toHaveLength(1);
    });
});
