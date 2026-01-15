import type { Airport } from "@/shared/types"
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"

export interface FlightOffer {
  id: string
  price: {
    total: string
    currency: string
  }
  itineraries: Array<{
    duration: string
    segments: Array<{
      departure: {
        iataCode: string
        at: string
      }
      arrival: {
        iataCode: string
        at: string
      }
      carrierCode: string
      number: string
      duration: string
    }>
  }>
  validatingAirlineCodes: string[]
}

export interface FlightSearchResponse {
  data: FlightOffer[]
  dictionaries?: {
    carriers?: Record<string, string>
  }
  meta?: {
    count: number
  }
}

export interface FlightSearchParams {
  originLocationCode: string
  destinationLocationCode: string
  departureDate: string
  adults: number
  returnDate?: string
  currencyCode?: string
}

export interface PriceTrendData {
  date: string
  price: number
}

export interface PriceTrendsParams {
  originLocationCode: string
  destinationLocationCode: string
  departureDate: string
  adults: number
  daysBefore?: number
  daysAfter?: number
  currencyCode?: string
}

export interface PriceTrendsResponse {
  data: PriceTrendData[]
}

export const amadeusApi = createApi({
  reducerPath: "amadeusApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "/api",
  }),
  endpoints: (builder) => ({
    searchFlights: builder.query<FlightSearchResponse, FlightSearchParams>({
      query: (params) => ({
        url: "/flights/search",
        params,
      }),
    }),
    searchAirports: builder.query<{ data: Airport[] }, string>({
      query: (keyword) => ({
        url: "/airports/search",
        params: { keyword },
      }),
    }),
    getPriceTrends: builder.query<PriceTrendsResponse, PriceTrendsParams>({
      query: (params) => ({
        url: "/flights/price-trends",
        params: {
          ...params,
          daysBefore: params.daysBefore || 5,
          daysAfter: params.daysAfter || 5,
        },
      }),
    }),
  }),
})

export const {
  useSearchFlightsQuery,
  useLazySearchFlightsQuery,
  useSearchAirportsQuery,
  useGetPriceTrendsQuery,
} = amadeusApi
