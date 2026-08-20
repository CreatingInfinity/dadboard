import React, { useEffect, useState } from "react";
import Weather from "./Weather";
import DadJoke from "./DadJoke";

export default function News() {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [index, setIndex] = useState(0);
 
  useEffect(() => {
    const fetchJoke = async () => {
      try {
        const response = await fetch("https://icanhazdadjoke.com/");

        const result = await response.json();

      } catch (err) {
        setError(err.message);
      }
    };
    fetchJoke();
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          "https://noozra.com/api/articles?category=tech&limit=15",
        );

        if (!response.ok) {
          throw new Error(`Error! Status ${response.status}`);
        }
        const result = await response.json();
        setData(result.articles);

      } catch (err) {
        setError(err.message);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (data.length === 0) return;

    const interval = setInterval(() => {
      setIndex((prevIndex) => {
        const nextIndex = prevIndex + 3;

        return nextIndex >= data.length ? 0 : nextIndex;
      });
    }, 20000);
    return () => clearInterval(interval);
  }, [data.length]);

  const displayIndex = data.slice(index, index + 3);

  return (
    <div className="flex">
        {/* News */}
      <div className="pt-2 pr-2 pl-5">
        <div className="flex justify-between mr-2">
          <p className="font-thin pb-2">WHAT'S GOING ON?</p>
          <ul>
            <li>
              <a
                className="flex items-center opacity-60 font-thin text-xs"
                href=""
              >
                <svg
                  viewBox="0 0 24 24"
                  height={20}
                  width={20}
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g
                    id="SVGRepo_tracerCarrier"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></g>
                  <g id="SVGRepo_iconCarrier">
                    {" "}
                    <path
                      d="M7 10L12 15L17 10"
                      stroke="#F5F5F5"
                      stroke-width="1.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>{" "}
                  </g>
                </svg>
                Tech
              </a>
            </li>
          </ul>
        </div>
        <div className="flex gap-1">
          {displayIndex.map((article) => (
            <div
              key={article.id}
              className="h-[30rem] w-80 shrink-0 card border-main rounded overflow-hidden"
            >
              <img
                src={article.image_url}
                alt={article.headline}
                className="w-full h-70 object-cover"
              />

              <div className="p-4">
                <h2 className="font-bold mt-2">{article.headline}</h2>
                {article ? article.article : "Loading....."}
                <p className="text-sm mt-3">{article.source}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col w-full gap-1 pt-10 pr-5 pl-1">
        <Weather />
        <DadJoke />
      </div>
    </div>
  );
}
