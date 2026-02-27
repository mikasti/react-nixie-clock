import React from 'react';
import { render } from '@testing-library/react';
import '@testing-library/jest-dom';
import NixieClock from '../../../components/timer/nixieClock/NixieClock';

describe('NixieClock', () => {
    it('formats 0 seconds correctly as 00:00:00', () => {
        const { getAllByText } = render(<NixieClock seconds={0} />);
        const zeros = getAllByText('0');
        expect(zeros).toHaveLength(6);
        expect(getAllByText(':')).toHaveLength(2);
    });

    it('formats hours, minutes, and seconds correctly', () => {
        // 3661 seconds = 1 hour, 1 minute, 1 second (01:01:01)
        const { getAllByText } = render(<NixieClock seconds={3661} />);

        // Should have three '0's and three '1's
        expect(getAllByText('0')).toHaveLength(3);
        expect(getAllByText('1')).toHaveLength(3);
    });

    it('handles large numbers of seconds', () => {
        // 360000 seconds = 100 hours
        // Expected "100:00:00"
        const { getByText, getAllByText } = render(<NixieClock seconds={360000} />);
        expect(getByText('1')).toBeInTheDocument();
        expect(getAllByText('0')).toHaveLength(6);
    });
});
