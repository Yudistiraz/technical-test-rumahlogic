"use client";
import RegionSelector from "@/public/components/RegionSelector";
import WeatherCard from "@/public/components/WeatherCard";

import { useState } from "react";

export default function Home() {
  const [provincesCode, setProvincesCode] = useState("");
  const [regenciesCode, setRegenciesCode] = useState("");
  const [districtsCode, setDistrictsCode] = useState("");
  const [villagesCode, setVillagesCode] = useState("");

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-col w-full px-8 gap-4">
        <RegionSelector
          onSelect={(val) => {
            setProvincesCode(val);
          }}
        />

        <RegionSelector
          type="regencies"
          chainedValue={provincesCode}
          onSelect={(val) => {
            setRegenciesCode(val);
          }}
        />

        <RegionSelector
          type="districts"
          chainedValue={regenciesCode}
          onSelect={(val) => {
            setDistrictsCode(val);
          }}
        />

        <RegionSelector
          type="villages"
          chainedValue={districtsCode}
          onSelect={(val) => {
            setVillagesCode(val);
          }}
        />

        <WeatherCard code={villagesCode} />
      </main>
    </div>
  );
}
