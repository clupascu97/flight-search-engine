"use client"

import { CurrencySelector } from "@/components/layout/currency-selector"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { useSearchFlightsQuery } from "@/features/flights/api/amadeus.api"
import { FlightResults, FlightSearchForm } from "@/features/flights/components"
import { useAppSelector } from "@/shared/hooks"
import { Plane } from "lucide-react"
import { useMemo } from "react"

export default function Home() {
  const currentSearchParams = useAppSelector((state) => state.flight.currentSearchParams)
  const currency = useAppSelector((state) => state.flight.currency)

  const flightsQuery = useSearchFlightsQuery(
    currentSearchParams
      ? {
          ...currentSearchParams,
          currencyCode: currency,
        }
      : {
          originLocationCode: "",
          destinationLocationCode: "",
          departureDate: "",
          adults: 1,
          currencyCode: currency,
        },
    {
      skip:
        !currentSearchParams ||
        !currentSearchParams.originLocationCode ||
        !currentSearchParams.destinationLocationCode,
    }
  )

  const hasSearchResults = useMemo(() => !!flightsQuery.data, [flightsQuery.data])

  return (
    <main className="min-h-screen">
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary">
                <Plane className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-balance">SpotterSky</h1>
                <p className="text-xs text-muted-foreground">Find your perfect flight</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <CurrencySelector />
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <FlightSearchForm />
        <FlightResults hasSearchResults={hasSearchResults} flightsQuery={flightsQuery} />
      </div>
    </main>
  )
}
