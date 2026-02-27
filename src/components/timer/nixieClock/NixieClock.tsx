import React, { FC } from "react";
import { TimeDisplay, Digit, Separator } from "./NixieClock.styles";

const formatTime = (totalSeconds: number): string => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const formatToTwoFractal = (time: number): string => {
        return String(time).padStart(2, '0');
    };
    return `${formatToTwoFractal(hours)}:${formatToTwoFractal(minutes)}:${formatToTwoFractal(seconds)}`;
};

interface NixieClockProps {
    seconds: number;
}

const NixieClock: FC<NixieClockProps> = ({ seconds }) => {
    return (
        <TimeDisplay>
            {formatTime(seconds).split('').map((char, index) => (
                char === ':' ? (
                    <Separator key={index}>{char}</Separator>
                ) : (
                    <Digit key={index}>{char}</Digit>
                )
            ))}
        </TimeDisplay>
    );
};

export default NixieClock;
