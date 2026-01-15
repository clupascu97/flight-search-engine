"use client"

import type { useSearchFlightsQuery } from "@/features/flights/api/amadeus.api"
import { memo, type FC } from "react"
import { FlightFilters } from "./flight-filters"
import { FlightList } from "./flight-list"
import { PriceGraph } from "./price-graph"

interface FlightResultsProps {
  hasSearchResults: boolean
  flightsQuery: ReturnType<typeof useSearchFlightsQuery>
}

export const FlightResults: FC<FlightResultsProps> = memo(({ hasSearchResults, flightsQuery }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {hasSearchResults && (
        <aside className="lg:col-span-1">
          <FlightFilters />
        </aside>
      )}

      <div className={`space-y-6 ${hasSearchResults ? "lg:col-span-3" : "lg:col-span-4"}`}>
        <PriceGraph />
        <FlightList flightsQuery={flightsQuery} />
      </div>
    </div>
  )
})

FlightResults.displayName = "FlightResults"
