"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { useSearchFlightsQuery } from "@/features/flights/api/amadeus.api"
import { useAppDispatch, useAppSelector } from "@/shared/hooks"
import type { Flight } from "@/shared/types"
import { ArrowRight, Clock, MapPin, Plane } from "lucide-react"
import { memo, useEffect, useMemo, type FC } from "react"
import { setAvailableAirlines } from "../store/flight.slice"
import { CURRENCY_INFO } from "../types/currency.enums"
import { processFlights } from "../utils/flight.utils"
import { FlightListSkeleton } from "./flight-list-skeleton"

interface FlightListProps {
  flightsQuery: ReturnType<typeof useSearchFlightsQuery>
}

export const FlightList: FC<FlightListProps> = memo(({ flightsQuery }) => {
  const dispatch = useAppDispatch()
  const filters = useAppSelector((state) => state.flight.filters)
  const sortBy = useAppSelector((state) => state.flight.sortBy)
  const currentSearchParams = useAppSelector((state) => state.flight.currentSearchParams)
  const currency = useAppSelector((state) => state.flight.currency)

  const { data: flightsData, isLoading, isFetching, error } = flightsQuery

  const filteredFlights = useMemo(
    () => processFlights(flightsData, filters, sortBy),
    [flightsData, filters, sortBy]
  )

  useEffect(() => {
    if (flightsData?.dictionaries?.carriers) {
      const airlines = Object.entries(flightsData.dictionaries.carriers)
        .map(([code, name]) => ({
          code,
          name: (name as string) || code,
        }))
        .sort((a, b) => a.name.localeCompare(b.name))

      dispatch(setAvailableAirlines(airlines))
    }
  }, [flightsData, dispatch])

  if (isLoading || isFetching) {
    return <FlightListSkeleton />
  }

  if (error) {
    return (
      <Card className="p-12 bg-card border-border">
        <div className="text-center">
          <Plane className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Error loading flights</h3>
          <p className="text-sm text-muted-foreground">
            {(error as any)?.data?.message || "Please try again later"}
          </p>
        </div>
      </Card>
    )
  }

  if (
    !currentSearchParams ||
    !currentSearchParams.originLocationCode ||
    !currentSearchParams.destinationLocationCode
  ) {
    return (
      <Card className="p-12 bg-card border-border">
        <div className="text-center">
          <Plane className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Start your search</h3>
          <p className="text-sm text-muted-foreground">
            Enter your travel details above to find flights
          </p>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {filteredFlights.length} {filteredFlights.length === 1 ? "flight" : "flights"} found
        </p>
      </div>

      {filteredFlights.map((flight: Flight) => (
        <Card
          key={flight.id}
          className="p-6 bg-card border-border hover:border-primary/50 transition-colors"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-secondary">
                  <Plane className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">{flight.airline}</p>
                  <p className="text-xs text-muted-foreground">
                    {flight.airlineCode} {flight.flightNumber}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold font-mono">{flight.departure.time}</p>
                  <p className="text-sm text-muted-foreground">{flight.departure.airport}</p>
                </div>

                <div className="flex-1 flex flex-col items-center gap-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{flight.duration}</span>
                  </div>
                  <div className="w-full h-px bg-border relative">
                    <ArrowRight className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground bg-card" />
                  </div>
                  {flight.stops > 0 && (
                    <div className="flex flex-col items-center gap-2 w-full">
                      <Badge variant="secondary" className="text-xs">
                        {flight.stops} {flight.stops === 1 ? "stop" : "stops"}
                      </Badge>
                      {flight.stopAirports && flight.stopAirports.length > 0 && (
                        <div className="w-full space-y-2">
                          {flight.stopAirports.map((stop, index) => (
                            <div
                              key={`${stop.airport}-${index}`}
                              className="bg-muted/50 rounded-lg p-2 border border-border"
                            >
                              <div className="flex items-center justify-between gap-2 mb-1.5">
                                <div className="flex items-center gap-1.5">
                                  <MapPin className="w-3 h-3 text-primary" />
                                  <span className="font-semibold text-sm">{stop.airport}</span>
                                </div>
                                <Badge variant="outline" className="text-[10px] px-1.5 py-0.5">
                                  {stop.layoverDuration}
                                </Badge>
                              </div>
                              <div className="flex items-center justify-between text-xs text-muted-foreground">
                                <div className="flex items-center gap-1">
                                  <span className="font-medium">Arrives:</span>
                                  <span className="font-mono">{stop.arrivalTime}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <span className="font-medium">Departs:</span>
                                  <span className="font-mono">{stop.departureTime}</span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                  {flight.stops === 0 && (
                    <Badge variant="outline" className="text-xs border-primary/50 text-primary">
                      Nonstop
                    </Badge>
                  )}
                </div>

                <div className="text-center">
                  <p className="text-2xl font-bold font-mono">{flight.arrival.time}</p>
                  <p className="text-sm text-muted-foreground">{flight.arrival.airport}</p>
                </div>
              </div>
            </div>

            <div className="flex md:flex-col items-center md:items-end gap-3">
              <div className="text-right">
                <p className="text-3xl font-bold">
                  {CURRENCY_INFO[currency].symbol}
                  {Math.round(flight.price)}
                </p>
                <p className="text-xs text-muted-foreground">per person</p>
              </div>
              <Button size="lg" className="w-full md:w-auto">
                Select
              </Button>
            </div>
          </div>
        </Card>
      ))}

      {filteredFlights.length === 0 && flightsData?.data && (
        <Card className="p-12 bg-card border-border">
          <div className="text-center">
            <Plane className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No flights found</h3>
            <p className="text-sm text-muted-foreground">
              Try adjusting your filters to see more results
            </p>
          </div>
        </Card>
      )}
    </div>
  )
})

FlightList.displayName = "FlightList"
