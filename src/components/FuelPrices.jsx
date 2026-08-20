import React, { useEffect, useState } from "react";

export default function FuelPrices() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [index, setIndex] = useState(0);

  const randomIndex = Math.floor(Math.random() * data.length);

  useEffect(() => {
    const fetchFuel = async () => {
      try {
        const response = await fetch("https://openvan.camp/api/fuel/prices");

        if (!response.ok) {
          throw new Error(`Error! Status ${response.status}`);
        }

        const result = await response.json();

        const fuelArray = Object.values(result.data);
        setData(fuelArray.slice(0, 20));
      } catch (err) {
        setError(err.message);
      }
    };
    fetchFuel();
  }, []);

  useEffect(() => {
    if (data.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prevIndex) =>
        prevIndex + 1 >= data.length ? 0 : prevIndex + 1,
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [data.length]);

  const currentFuel = data[index];

  return (
    <div className="card w-full h-20 relative">
      {currentFuel && (
        <div className="h-full p-2 border-right">
          <h1 className="font-thin text-xs opacity-80">Fuel Prices</h1>
          <h1 className="logo text-right absolute right-5">
            {currentFuel.country_code}
          </h1>
          <div className="flex justify-between w-full">
            <div className="flex-1">
              <p>Gasoline</p>
              <div className="flex items-center gap-2">
                <svg
                  fill={
                    currentFuel.price_changes.gasoline > 0
                      ? "#22C55E"
                      : "#EF4444"
                  }
                  className={
                    currentFuel.price_changes.gasoline > 0
                      ? "rotate-180"
                      : "rotate-none"
                  }
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  height={10}
                  width={10}
                >
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g
                    id="SVGRepo_tracerCarrier"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></g>
                  <g id="SVGRepo_iconCarrier">
                    <path d="M11.178 19.569a.998.998 0 0 0 1.644 0l9-13A.999.999 0 0 0 21 5H3a1.002 1.002 0 0 0-.822 1.569l9 13z"></path>
                  </g>
                </svg>
                <p
                  className={
                    currentFuel.price_changes.gasoline > 0
                      ? "text-green-500"
                      : "text-red-500"
                  }
                >
                  {currentFuel.currency} {currentFuel.price_changes.gasoline}
                </p>
              </div>
            </div>
            <div className="flex-1">
              <p>Diesel</p>
              <div className="flex items-center gap-2">
                <svg
                  fill={
                    currentFuel.price_changes.diesel > 0
                      ? "#22C55E"
                      : "#EF4444"
                  }
                  className={
                    currentFuel.price_changes.diesel > 0
                      ? "rotate-180"
                      : "rotate-none"
                  }
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  height={10}
                  width={10}
                >
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g
                    id="SVGRepo_tracerCarrier"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></g>
                  <g id="SVGRepo_iconCarrier">
                    <path d="M11.178 19.569a.998.998 0 0 0 1.644 0l9-13A.999.999 0 0 0 21 5H3a1.002 1.002 0 0 0-.822 1.569l9 13z"></path>
                  </g>
                </svg>
                <p
                  className={
                    currentFuel.price_changes.diesel > 0
                      ? "text-green-500"
                      : "text-red-500"
                  }
                >
                  {currentFuel.currency} {currentFuel.price_changes.diesel} 
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
