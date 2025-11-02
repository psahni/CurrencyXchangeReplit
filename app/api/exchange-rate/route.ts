import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const from = searchParams.get("from") || "USD";
  const to = searchParams.get("to") || "EUR";
  const amount = parseFloat(searchParams.get("amount") || "1");

  if (isNaN(amount) || amount <= 0) {
    return NextResponse.json(
      { error: "Invalid amount" },
      { status: 400 }
    );
  }

  try {
    const apiUrl = `https://api.exchangerate-api.com/v4/latest/${from}`;
    const response = await fetch(apiUrl, {
      next: { revalidate: 3600 }
    });

    if (!response.ok) {
      throw new Error("Failed to fetch exchange rates");
    }

    const data = await response.json();
    
    if (!data.rates || !data.rates[to]) {
      return NextResponse.json(
        { error: "Currency not supported" },
        { status: 400 }
      );
    }

    const rate = data.rates[to];
    const convertedAmount = amount * rate;
    const lastUpdated = new Date(data.date).toLocaleString();

    return NextResponse.json({
      from,
      to,
      amount,
      rate,
      convertedAmount,
      lastUpdated,
    });
  } catch (error) {
    console.error("Error fetching exchange rate:", error);
    return NextResponse.json(
      { error: "Unable to fetch exchange rates" },
      { status: 500 }
    );
  }
}
