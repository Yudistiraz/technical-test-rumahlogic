export interface RegionData {
  code: string;
  name: string;
}

export async function fetchRegion(
  type: "provinces" | "regencies" | "districts" | "villages",
  chainedValue?: string,
): Promise<RegionData[]> {
  const BASE_URL = "https://wilayah-api-id.vercel.app/api/wilayah/";
  const finalUrl =
    type === "provinces" ? "provinces" : `${type}?kode=${chainedValue}`;
  const response = await fetch(`${BASE_URL}${finalUrl}`);
  const data = await response.json();

  return data;
}
