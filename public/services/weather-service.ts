export interface Lokasi {
  adm1: string;
  adm2: string;
  adm3: string;
  adm4: string;
  provinsi: string;
  kotkab: string;
  kecamatan: string;
  desa: string;
  lon: number;
  lat: number;
  timezone: string;
}

export interface Weather {
  datetime: string;
  t: number;
  tcc: number;
  tp: number;
  weather: number;
  weather_desc: string;
  weather_desc_en: string;
  wd_deg: 194;
  wd: string;
  wd_to: string;
  ws: number;
  hu: number;
  vs: null;
  vs_text: null;
  time_index: string;
  analysis_date: string;
  image: string;
  utc_datetime: string;
  local_datetime: string;
}

export interface CuacaData {
  lokasi: Lokasi;
  cuaca: Weather[][];
}

export interface WeatherData {
  lokasi: Lokasi;
  data: CuacaData[];
}

export async function fetchWeather(code: string): Promise<WeatherData> {
  const BASE_URL = "/api/weather";
  const response = await fetch(`${BASE_URL}?code=${code}`);
  const data = await response.json();
  return data;
}
