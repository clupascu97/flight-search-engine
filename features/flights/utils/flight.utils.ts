import type { FlightOffer, FlightSearchResponse } from "@/features/flights/api/amadeus.api"
import type { Flight } from "@/shared/types"
import dayjs from "dayjs"
import customParseFormat from "dayjs/plugin/customParseFormat"
import type { FlightFilters } from "../store/flight.slice"
import { DepartureTimeFilter, SortBy, StopsFilter } from "../types/flight.enums"

dayjs.extend(customParseFormat)

const formatTime = (dateString: string): string => {
  return dayjs(dateString).format("HH:mm")
}

export const transformFlightOffers = (offers: FlightOffer[]): Flight[] => {
  return offers.map((offer) => {
    const segments = offer.itineraries[0].segments
    const segment = segments[0]
    const lastSegment = segments[segments.length - 1]
    const stops = segments.length - 1

    const stopAirports =
      stops > 0
        ? segments.slice(0, -1).map((seg, index) => {
            const nextSegment = segments[index + 1]
            const arrivalDate = dayjs(seg.arrival.at)
            const departureDate = dayjs(nextSegment.departure.at)
            const layoverMinutes = departureDate.diff(arrivalDate, "minute")
            const layoverHours = Math.floor(layoverMinutes / 60)
            const layoverMins = layoverMinutes % 60
            const layoverDuration =
              layoverHours > 0 ? `${layoverHours}h ${layoverMins}m` : `${layoverMins}m`

            return {
              airport: seg.arrival.iataCode,
              arrivalTime: formatTime(seg.arrival.at),
              departureTime: formatTime(nextSegment.departure.at),
              layoverDuration,
            }
          })
        : undefined

    return {
      id: offer.id,
      airline: segment.carrierCode,
      airlineCode: segment.carrierCode,
      flightNumber: segment.number,
      departure: {
        time: formatTime(segment.departure.at),
        airport: segment.departure.iataCode,
      },
      arrival: {
        time: formatTime(lastSegment.arrival.at),
        airport: lastSegment.arrival.iataCode,
      },
      duration: offer.itineraries[0].duration.replace("PT", "").toLowerCase(),
      stops,
      stopAirports,
      price: Number.parseFloat(offer.price.total),
    }
  })
}

export const filterFlights = (flights: Flight[], filters: FlightFilters): Flight[] => {
  return flights.filter((flight) => {
    if (flight.price > filters.maxPrice) return false

    if (filters.stops === StopsFilter.NONSTOP && flight.stops !== 0) return false
    if (filters.stops === StopsFilter.ONE_STOP && flight.stops > 1) return false

    if (filters.airlines.length > 0 && !filters.airlines.includes(flight.airlineCode)) {
      return false
    }

    if (filters.departureTime !== DepartureTimeFilter.ANY) {
      const hour = dayjs(flight.departure.time, "HH:mm").hour()
      if (filters.departureTime === DepartureTimeFilter.MORNING && (hour < 6 || hour >= 12))
        return false
      if (filters.departureTime === DepartureTimeFilter.AFTERNOON && (hour < 12 || hour >= 18))
        return false
      if (filters.departureTime === DepartureTimeFilter.EVENING && (hour < 18 || hour >= 24))
        return false
    }

    return true
  })
}

export const sortFlights = (flights: Flight[], sortBy: SortBy): Flight[] => {
  const sorted = [...flights]

  sorted.sort((a, b) => {
    if (sortBy === SortBy.PRICE) return a.price - b.price
    if (sortBy === SortBy.DURATION) {
      const aDuration = Number.parseInt(a.duration.replace(/[^\d]/g, ""))
      const bDuration = Number.parseInt(b.duration.replace(/[^\d]/g, ""))
      return aDuration - bDuration
    }
    return a.departure.time.localeCompare(b.departure.time)
  })

  return sorted
}

export const processFlights = (
  flightsData: FlightSearchResponse | undefined,
  filters: FlightFilters,
  sortBy: SortBy
): Flight[] => {
  if (!flightsData?.data) return []

  const transformed = transformFlightOffers(flightsData.data)
  const filtered = filterFlights(transformed, filters)
  const sorted = sortFlights(filtered, sortBy)

  return sorted
}
