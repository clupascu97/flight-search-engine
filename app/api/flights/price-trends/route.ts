import { getAmadeusToken } from "@/lib/api/amadeus"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const originLocationCode = searchParams.get("originLocationCode")
    const destinationLocationCode = searchParams.get("destinationLocationCode")
    const departureDate = searchParams.get("departureDate")
    const adults = searchParams.get("adults")
    const daysBefore = Number.parseInt(searchParams.get("daysBefore") || "5")
    const daysAfter = Number.parseInt(searchParams.get("daysAfter") || "5")
    const currencyCode = searchParams.get("currencyCode") || "USD"

    if (!originLocationCode || !destinationLocationCode || !departureDate || !adults) {
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
    }

    const token = await getAmadeusToken()
    const baseDate = new Date(departureDate)
    const priceData: Array<{ date: string; price: number }> = []

    // Generate dates around the departure date
    const dates: string[] = []
    for (let i = -daysBefore; i <= daysAfter; i++) {
      const date = new Date(baseDate)
      date.setDate(date.getDate() + i)
      dates.push(date.toISOString().split("T")[0])
    }

    // Fetch prices for each date
    for (const date of dates) {
      try {
        const amadeusParams = new URLSearchParams({
          originLocationCode,
          destinationLocationCode,
          departureDate: date,
          adults,
          max: "10",
          currencyCode,
        })

        const response = await fetch(
          `https://test.api.amadeus.com/v2/shopping/flight-offers?${amadeusParams}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        if (response.ok) {
          const data = await response.json()
          if (data.data && data.data.length > 0) {
            // Get the minimum price from the offers
            const prices = data.data.map((offer: { price: { total: string } }) =>
              Number.parseFloat(offer.price.total)
            )
            const minPrice = Math.min(...prices)
            priceData.push({ date, price: minPrice })
          }
        }
      } catch (error) {
        console.error(`Error fetching price for date ${date}:`, error)
      }
    }

    return NextResponse.json({ data: priceData })
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
