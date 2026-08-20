import React, { useEffect, useState } from "react";

export default function CryptoPrices() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://api.coinpaprika.com/v1/tickers");

        if (!response.ok) {
          throw new Error(`Error Status: ${response.status}`);
        }

        const result = await response.json();
        // console.log(result);
        setData(result);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchData();
  }, [0]);

  useEffect(() => {
    if (data.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prevIndex) =>
        prevIndex + 1 >= data.length ? 0 : prevIndex + 1,
      );
    }, 5000);
  }, [data.length]);

  const currentIndex = data[index];
  const change1h = currentIndex?.quotes?.USD?.percent_change_1h ?? 0;

  return (
    <div className="card w-full h-20 relative">
      {currentIndex && (
        <div className="h-full p-2 border-right">
          <h1 className="font-thin text-xs opacity-80">₿ CRYPTO MARKET</h1>
          <h1 className="logo text-right absolute right-5">
            {currentIndex.symbol}
          </h1>
          <div className="flex-1">
            <p className="uppercase">{currentIndex.name}</p>
            <div className="flex items-center gap-2">
              <svg
                fill={
                  change1h > 0 ? "#22C55E" : "#EF4444"
                }
                className={
                  change1h > 0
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
                  change1h > 0
                    ? "text-green-500"
                    : "text-red-500"
                }
              >
                ${change1h.toFixed(3)}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
