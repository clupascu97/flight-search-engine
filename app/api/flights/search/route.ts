import { getAmadeusToken } from "@/lib/api/amadeus"
import { type NextRequest, NextResponse } from "next/server"

interface FlightSearchParams {
  originLocationCode: string
  destinationLocationCode: string
  departureDate: string
  adults: number
  returnDate?: string
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const originLocationCode = searchParams.get("originLocationCode")
    const destinationLocationCode = searchParams.get("destinationLocationCode")
    const departureDate = searchParams.get("departureDate")
    const adults = searchParams.get("adults")
    const returnDate = searchParams.get("returnDate")
    const currencyCode = searchParams.get("currencyCode") || "USD"

    if (!originLocationCode || !destinationLocationCode || !departureDate || !adults) {
      return NextResponse.json({ error: "Missing required parameters" }, { status: 400 })
    }

    const token = await getAmadeusToken()

    const amadeusParams = new URLSearchParams({
      originLocationCode,
      destinationLocationCode,
      departureDate,
      adults,
      max: "50",
      currencyCode,
    })

    if (returnDate) {
      amadeusParams.append("returnDate", returnDate)
    }

    const response = await fetch(
      `https://test.api.amadeus.com/v2/shopping/flight-offers?${amadeusParams}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    if (!response.ok) {
      const errorData = await response.json()
      return NextResponse.json(
        { error: "Failed to fetch flights", details: errorData },
        { status: response.status }
      )
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
