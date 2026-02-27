import React from 'react';
import { render, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import MainClockPage from '../../../components/timer/MainClockPage';

describe('MainClockPage component', () => {
    it('defaults to clock mode', () => {
        const { getByText, queryByText } = render(<MainClockPage />);

        // Clock mode shouldn't have Stopwatch or Timer action buttons
        expect(queryByText('Start stopwatch')).not.toBeInTheDocument();
        expect(queryByText('Start timer')).not.toBeInTheDocument();

        // Make sure headers are clickable
        expect(getByText('Clock')).toBeInTheDocument();
        expect(getByText('Stopwatch')).toBeInTheDocument();
        expect(getByText('Timer')).toBeInTheDocument();
    });

    it('switches to Stopwatch mode when clicked', () => {
        const { getByText, queryByText } = render(<MainClockPage />);

        const stopwatchTab = getByText('Stopwatch');
        fireEvent.click(stopwatchTab);

        expect(getByText('Start stopwatch')).toBeInTheDocument();
        expect(queryByText('Start timer')).not.toBeInTheDocument();
    });

    it('switches to Timer mode when clicked', () => {
        const { getByText, queryByText } = render(<MainClockPage />);

        const timerTab = getByText('Timer');
        fireEvent.click(timerTab);

        expect(getByText('Start timer')).toBeInTheDocument();
        expect(queryByText('Start stopwatch')).not.toBeInTheDocument();
    });
});
