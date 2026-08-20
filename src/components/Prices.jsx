import React, { useEffect, useState } from "react";
import FuelPrices from "./FuelPrices";
import CryptoPrices from "./CryptoPrices";

export default function Prices() {
  
  return (
    <div className="flex rounded border-main overflow-hidden mt-5 ml-5 mr-5">
      <FuelPrices />
      <CryptoPrices />
      <div className="card h-20 w-full"></div>
      <div className="card h-20 w-full"></div>
    </div>
  );
}
