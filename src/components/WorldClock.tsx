import { useState, useEffect } from "react";

type WorldClockProps = {
  title: string;
  offset: number;
  onRemove: () => void;
};

function WorldClock({ title, offset, onRemove }: WorldClockProps) {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => {
      clearInterval(timer);
    };
  }, []);

  const cityTime = new Date(
    now.getTime() + offset * 3600000
  );

  const formattedTime = cityTime.toLocaleTimeString("ru-RU", {
    timeZone: "UTC",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });

  return (
    <div
      style={{
        border: "1px solid gray",
        padding: "15px",
        marginTop: "10px"
      }}
    >
      <h2>{title}</h2>

      <p>{formattedTime}</p>

      <button onClick={onRemove}>
        Удалить
      </button>
    </div>
  );
}

export default WorldClock;
