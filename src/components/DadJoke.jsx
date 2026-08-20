import React, { useEffect, useState } from "react";

export default function DadJoke() {
  const [jokes, setJokes] = useState([]);
  const [error, setError] = useState(null);

  const fetchJokes = async () => {
    try {
      const response = await fetch("https://icanhazdadjoke.com/", {
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Status Error: ${response.status}`);
      }

      const result = await response.json();

      setJokes(result.joke);

    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchJokes();
  }, []);

  return (
    <div className="card h-full basis-xs flex flex-col items-between w-full border-main rounded relative">
      <p className="p-5">😂 DAD JOKE OF THE MOMENT</p>
      <p className="p-10">{jokes || "Loading..."}</p>
      <button
        onClick={fetchJokes}
        className="button m-0 absolute shrink-0 text-sm right-5 top-2 rounded-full"
      >
        ↻
      </button>
    </div>
  );
}
