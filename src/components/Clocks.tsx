import { type ClockType } from "./models";
import React, { useEffect, useState } from "react";

interface ClockProps {
    clock: ClockType;
    deleteClock: (event: React.MouseEvent<HTMLDivElement>) => void;
}

export default function Clock({ clock, deleteClock }: ClockProps){
    const [time, setTime ] = useState(new Date());
     const { city, timeZone, id } = clock;

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const localTime = new Date(time.getTime() + timeZone * 60 * 60 * 1000);
    const hours = localTime.getUTCHours();
    const minutes = localTime.getUTCMinutes();
  const seconds = localTime.getUTCSeconds();

    return (
        <div>
        <div className="clock-title">{ city }</div>
        <div className="clock">
            <div className="clock-cross" onClick={ deleteClock } data-id={ id }>X</div>
            <div className="hour" style={{ transform: `rotate(${30 * (hours + (1/60) * minutes)}deg)` }}></div>
            <div className="minute" style={{ transform: `rotate(${6 * (minutes + (1/60) * seconds)}deg)` }}></div>
            <div className="second" style={{ transform: `rotate(${seconds * 6}deg)` }}></div>
            <div className="dot"></div>
        </div>
        </div>
    )
}