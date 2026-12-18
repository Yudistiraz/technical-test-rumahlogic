"use client";
import { fetchRegion, RegionData } from "@/public/services/region-service";
import React, { useEffect, useState } from "react";

interface RegionSelectorProps {
  type?: "provinces" | "regencies" | "districts" | "villages";
  chainedValue?: string;
  onSelect: (val: string) => void;
}

export default function RegionSelector({
  type = "provinces",
  chainedValue = "",
  onSelect = () => {},
}: RegionSelectorProps) {
  const [options, setOptions] = useState<RegionData[]>([]);

  useEffect(() => {
    async function getRegion() {
      const data = await fetchRegion(type, chainedValue);
      setOptions(data);
    }

    if (type === "provinces" || chainedValue?.length > 0) {
      getRegion();
    }
  }, [chainedValue]);

  useEffect(() => {
    onSelect("");
    setOptions([]);
  }, [chainedValue]);

  return (
    <select
      disabled={!options?.length}
      name=""
      id=""
      className="flex w-full bg-slate-700 p-4 rounded-2xl cursor-pointer disabled:bg-gray-600 disabled:text-gray-400"
      onChange={(e) => {
        onSelect(e.target.value);
      }}
    >
      <option value="">Select {type}</option>
      {options?.length > 0 && (
        <>
          {options?.map((option) => {
            return (
              <option key={option?.code} value={option?.code}>
                {option?.name}
              </option>
            );
          })}
        </>
      )}
    </select>
  );
}
