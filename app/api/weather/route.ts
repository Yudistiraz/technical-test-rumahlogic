import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const response = await fetch(
    `https://www.bmkg.go.id/publik/cuaca/31.71.03.1001`,
  );
  const data = await response.json();
  return NextResponse.json(data);
}
