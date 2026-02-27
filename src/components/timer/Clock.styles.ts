import styled from 'styled-components';

export const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 4rem;
    background-color: #121212;
    border-radius: 20px;
    box-shadow: inset 0 0 60px rgba(0, 0, 0, 0.8), 0 10px 30px rgba(0, 0, 0, 0.5);
    max-width: 80%;
    margin: 4rem auto;
    gap: 2.5rem;
    border: 2px solid #2a2a2a;
`;

export const Header = styled.div`
    display: flex;
    gap: 3rem;
    justify-content: center;
    width: 100%;
    margin-bottom: 1.5rem;
`;

export const Title = styled.h1<{ $active?: boolean }>`
    font-size: 2rem;
    color: #ff9d00;
    opacity: ${props => (props.$active ? 1 : 0.3)};
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.5rem;
    font-family: monospace;
    cursor: pointer;
    transition: all 0.3s ease;
    text-shadow: ${props =>
        props.$active
            ? '0 0 10px #ff9d00, 0 0 20px #ff9d00, 0 0 40px #ff9d00'
            : 'none'};

    &:hover {
        opacity: ${props => (props.$active ? 1 : 0.7)};
        text-shadow: ${props =>
        props.$active
            ? '0 0 10px #ff9d00, 0 0 20px #ff9d00, 0 0 40px #ff9d00'
            : '0 0 10px rgba(255, 157, 0, 0.5)'};
    }
`;

export const ButtonGroup = styled.div`
    display: flex;
    gap: 1.5rem;
    width: 100%;
`;

export const StyledButton = styled.button`
    flex: 1;
    padding: 1rem;
    font-size: 1.2rem;
    font-family: monospace;
    font-weight: bold;
    text-transform: uppercase;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.1s;
    box-shadow: 0 6px 0 #111, 0 10px 10px rgba(0, 0, 0, 0.5);
    margin-bottom: 6px; // Space for the pressed state
`;

export const ActionButton = styled(StyledButton)`
    background: linear-gradient(145deg, #cc4400, #993300);
    border: 2px solid #ff6600;
    color: #fff;
    text-shadow: 0 0 5px rgba(255, 255, 255, 0.5);

    &:hover {
        background: linear-gradient(145deg, #dd5500, #aa4400);
    }

    &:active {
        transform: translateY(6px);
        box-shadow: 0 0 0 #111, 0 4px 4px rgba(0, 0, 0, 0.5);
        margin-bottom: 0;
    }
    
    &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
`;

export const ClearButton = styled(StyledButton)`
    background: linear-gradient(145deg, #333, #222);
    border: 2px solid #555;
    color: #aaa;

    &:hover {
        background: linear-gradient(145deg, #444, #333);
        color: #ccc;
    }

    &:active {
        transform: translateY(6px);
        box-shadow: 0 0 0 #111, 0 4px 4px rgba(0, 0, 0, 0.5);
        margin-bottom: 0;
    }
`;

export const ControlsContainer = styled.div<{ $hidden: boolean }>`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 2rem;
    width: 100%;
    padding: 0 3rem;
    visibility: ${props => (props.$hidden ? 'hidden' : 'visible')};
`;

export const TimeButton = styled(ClearButton)`
    padding: 0.5rem;
    font-size: 1.2rem;
`;

export const TimerContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-items: center;
    width: 100%;
`;

