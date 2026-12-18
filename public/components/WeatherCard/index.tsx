"use client";

import {
  fetchWeather,
  Weather,
  WeatherData,
} from "@/public/services/weather-service";
import { useEffect, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface WeatherCardProps {
  code: string;
}

export default function WeatherCard({ code = "" }: WeatherCardProps) {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [chartDatas, setChartDatas] = useState<Weather[]>([]);

  useEffect(() => {
    async function getWeather() {
      const data = await fetchWeather(code);
      const weatherList = data?.data?.flatMap((item) => item?.cuaca?.flat());
      setWeatherData(data);
      const chartData = weatherList?.map((item) => ({
        ...item,
        local_datetime: item.local_datetime.slice(5, 16),
      }));

      console.log(chartData);

      setChartDatas(chartData);
    }

    if (code?.length > 0) {
      getWeather();
    }
  }, [code]);

  const tableHeader = ["Waktu", "Deskripsi cuaca", "Suhu", "Kelembapan"];

  return (
    <div className="flex flex-col w-full gap-4">
      <h2>Sumber data: BMKG</h2>

      <div className="flex flex-col w-full min-h-40 text-black bg-white rounded-2xl p-6">
        <h2>
          Perkiraan Cuaca Untuk : {weatherData?.lokasi?.kecamatan},
          {weatherData?.lokasi?.desa}, {weatherData?.lokasi?.kotkab}
        </h2>
        <h2>Grafik Perkiraan Suhu Berdasarkan Waktu</h2>
        {chartDatas && (
          <LineChart
            style={{
              width: "100%",
              aspectRatio: 1.618,
              maxWidth: 800,
              margin: "auto",
            }}
            responsive
            data={chartDatas}
          >
            <CartesianGrid strokeDasharray="5 5" />
            <XAxis dataKey="local_datetime" />
            <YAxis
              dataKey="t"
              width="auto"
              unit="°"
              domain={["dataMin - 2", "dataMax + 2"]}
            />
            <Line type="monotone" dataKey="uv" />
            <Line type="monotone" dataKey="t" />
            <Tooltip />
          </LineChart>
        )}

        <table className="mt-20">
          <tbody>
            <tr>
              {tableHeader?.map((header) => {
                return (
                  <th key={header} className="bg-amber-500 border-solid border">
                    {header}
                  </th>
                );
              })}
            </tr>
            {chartDatas?.map((data, index) => {
              return (
                <tr key={index}>
                  <th className="font-normal">{data?.local_datetime}</th>
                  <th className="font-normal flex items-center justify-center gap-4">
                    <img src={data?.image} alt="" className="w-8 h-8" />
                    {data?.weather_desc}
                  </th>
                  <th className="font-normal">{data?.t}°C</th>
                  <th className="font-normal">{data?.hu}%</th>
                </tr>
              );
            })}
          </tbody>
        </table>
        <table></table>
      </div>
    </div>
  );
}
