import React, { FC } from "react";
import NixieClock from "../nixieClock/NixieClock";
import useTimer from "../../../hooks/useTimer";
import { ButtonGroup, ActionButton, ClearButton, ControlsContainer, TimeButton, TimerContainer } from "../Clock.styles";

const NixieTimer: FC = () => {
    const { seconds, isRunning, toggle, reset, setTime } = useTimer({ initialValue: 0, isCountdown: true });

    const addTime = (amount: number) => {
        if (!isRunning) setTime(seconds + amount);
    };

    const subTime = (amount: number) => {
        if (!isRunning) setTime(Math.max(0, seconds - amount));
    };

    return (
        <TimerContainer>

            <ControlsContainer $hidden={isRunning}>
                <TimeButton onClick={() => addTime(3600)}>+ h</TimeButton>
                <TimeButton onClick={() => addTime(60)}>+ m</TimeButton>
                <TimeButton onClick={() => addTime(1)}>+ s</TimeButton>
            </ControlsContainer>

            <NixieClock seconds={seconds} />

            <ControlsContainer $hidden={isRunning}>
                <TimeButton onClick={() => subTime(3600)}>- h</TimeButton>
                <TimeButton onClick={() => subTime(60)}>- m</TimeButton>
                <TimeButton onClick={() => subTime(1)}>- s</TimeButton>
            </ControlsContainer>

            <ButtonGroup style={{ marginTop: '1rem' }}>
                <ActionButton
                    onClick={toggle}
                    disabled={seconds === 0 && !isRunning}
                >
                    {isRunning ? 'Pause timer' : 'Start timer'}
                </ActionButton>
                <ClearButton onClick={reset}>
                    Reset
                </ClearButton>
            </ButtonGroup>
        </TimerContainer>
    );
};

export default NixieTimer;
