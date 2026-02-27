import React, { FC, useEffect, useState } from "react";
import NixieClock from "../nixieClock/NixieClock";

const NixieCurrentClock: FC = () => {
    const [seconds, setSeconds] = useState(0);

    useEffect(() => {
        const updateCurrentTime = () => {
            const now = new Date();
            const totalSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
            setSeconds(totalSeconds);
        };

        updateCurrentTime();
        const intervalId = setInterval(updateCurrentTime, 1000);

        return () => clearInterval(intervalId);
    }, []);

    return <NixieClock seconds={seconds} />;
};

export default NixieCurrentClock;
