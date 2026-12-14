import { useState, type FormEvent } from "react";
import WorldClock from "./components/WorldClock";

type Clock = {
  id: string;
  title: string;
  offset: number;
};

function App() {
  const [city, setCity] = useState("");
  const [offset, setOffset] = useState("");

  const [clocks, setClocks] = useState<Clock[]>([]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (city.trim() === "" || offset.trim() === "") {
      return;
    }

    const timezone = Number(offset);

    if (
      !Number.isFinite(timezone) ||
      timezone < -12 ||
      timezone > 14
    ) {
      alert("Введите временную зону от -12 до +14");
      return;
    }

    const newClock: Clock = {
      id: crypto.randomUUID(),
      title: city.trim(),
      offset: timezone
    };

    setClocks((prev) => [...prev, newClock]);

    setCity("");
    setOffset("");
  }

  function handleRemove(id: string) {
    setClocks((prev) =>
      prev.filter((clock) => clock.id !== id)
    );
  }

  return (
    <div>
      <h1>Мировые часы</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="city">Название города</label>

        <input
          id="city"
          type="text"
          value={city}
          onChange={(event) => setCity(event.target.value)}
          required
        />

        <label htmlFor="offset">
          Временная зона UTC
        </label>

        <input
          id="offset"
          type="number"
          step="any"
          min="-12"
          max="14"
          value={offset}
          onChange={(event) => setOffset(event.target.value)}
          required
        />

        <button type="submit">
          Добавить
        </button>
      </form>

      <div>
        {clocks.map((clock) => (
          <WorldClock
            key={clock.id}
            title={clock.title}
            offset={clock.offset}
            onRemove={() => handleRemove(clock.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
