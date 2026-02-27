import React, { FC } from "react";
import NixieClock from "../nixieClock/NixieClock";
import { ButtonGroup, ActionButton, ClearButton } from "../Clock.styles";
import useTimer from "../../../hooks/useTimer";


const NixieStopWatch: FC = () => {
    const { seconds, isRunning, toggle, reset } = useTimer({ initialValue: 0, isCountdown: false });
    return (
        <>
            <NixieClock seconds={seconds} />

            <ButtonGroup>
                <ActionButton onClick={toggle}>
                    {isRunning ? 'Stop stopwatch' : 'Start stopwatch'}
                </ActionButton>
                <ClearButton onClick={reset}>
                    Clear stopwatch
                </ClearButton>
            </ButtonGroup>
        </>
    );
};

export default NixieStopWatch;
