import styled, { keyframes } from 'styled-components';

export const flicker = keyframes`
    0% {
        opacity: 0.8;
    }

    50% {
        opacity: 0.3;
    }

    100% {
        opacity: 1;
    }
`;

export const TimeDisplay = styled.div`
    display: flex;
    gap: 0.5rem;
    background-color: #050505;
    padding: 1.5rem 2rem;
    border-radius: 16px;
    border: 4px solid #1a1a1a;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.8), inset 0 0 20px rgba(0, 0, 0, 1);
`;

export const Digit = styled.span`
    font-family: 'VT323', monospace;
    font-size: 6rem;
    font-weight: normal;
    color: #fff2cc;
    line-height: 1;
    padding: 0.5rem 1rem;
    background: linear-gradient(180deg, rgba(20, 20, 20, 1) 0%, rgba(10, 10, 10, 1) 100%);
    border-radius: 40px;
    border: 2px solid rgba(255, 150, 0, 0.1);
    box-shadow:
        inset 0 0 15px rgba(255, 100, 0, 0.3),
        inset 0 20px 20px rgba(255, 255, 255, 0.05); // Glass glare effect

    // Glow
    text-shadow:
        0 0 5px #ffa600,
        0 0 15px #ff6600,
        0 0 25px #ff2a00,
        0 0 40px #ff0000;

    position: relative;
    overflow: hidden;

    // Wire mesh simulation inside the tube
    &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-image: radial-gradient(rgba(255, 150, 0, 0.15) 1px, transparent 1px);
        background-size: 4px 4px;
        z-index: 1;
        pointer-events: none;
        opacity: 0.4;
    }
`;

export const Separator = styled.span`
    font-family: 'VT323', monospace;
    font-size: 6rem;
    color: #fff2cc;
    display: flex;
    align-items: center;
    justify-content: center;
    text-shadow:
        0 0 5px #ffa600,
        0 0 15px #ff6600,
        0 0 25px #ff2a00;
    animation: ${flicker} 2s infinite alternate;
`;
