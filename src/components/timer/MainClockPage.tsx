import React, { FC, useState } from "react";

import NixieStopWatch from "./nixieStopWatch/NixieStopWatch";
import NixieTimer from "./nixieTimer/NixieTimer";
import NixieCurrentClock from "./nixieCurrentClock/NixieCurrentClock";
import { Container, Header, Title } from "./Clock.styles";


const MainClockPage: FC = () => {
    const [mode, setMode] = useState<'clock' | 'stopwatch' | 'timer'>('clock');

    return (
        <Container>
            <Header>
                <Title
                    $active={mode === 'clock'}
                    onClick={() => setMode('clock')}
                >
                    Clock
                </Title>
                <Title
                    $active={mode === 'stopwatch'}
                    onClick={() => setMode('stopwatch')}
                >
                    Stopwatch
                </Title>
                <Title
                    $active={mode === 'timer'}
                    onClick={() => setMode('timer')}
                >
                    Timer
                </Title>
            </Header>

            {mode === 'clock' && <NixieCurrentClock />}
            {mode === 'stopwatch' && <NixieStopWatch />}
            {mode === 'timer' && <NixieTimer />}
        </Container>
    );
};

export default MainClockPage;

