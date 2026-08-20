import React, { useEffect, useState } from "react";

export default function Header() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setDate(
        new Date().toLocaleString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        }),
      );
      setTime(  
        new Date().toLocaleString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <header className="flex bg-main justify-between text-text-color items-center w-full">
      <div className="p-5">
        <span className="logo">DAD</span>
        <span id="span-logo">BOARD.</span>
        <div className="font-thin text-secondary-color">
          Your daily briefing. No nonsense.
        </div>
      </div>
      <div className="grid pt-5 pr-5">
        <p className="text-right">{time}</p>
        <span>{date}</span>
        <span className="text-right">30°C</span>
      </div>
    </header>
  );
}
